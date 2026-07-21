import os
from datetime import datetime, timedelta
from typing import Optional

import firebase_admin
import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from firebase_admin import credentials, firestore
from pydantic import BaseModel

# Load environment variables
load_dotenv()

app = FastAPI(title="MorphoLoop Billing API")

# Initialize Firebase Admin
# In Google Cloud environments (like App Engine or Cloud Functions),
# ApplicationDefault credentials will work automatically.
# For local development, you may need to point GOOGLE_APPLICATION_CREDENTIALS
# to a service account JSON file.
if not firebase_admin._apps:
    try:
        cred = credentials.ApplicationDefault()
        firebase_admin.initialize_app(cred)
    except Exception:
        # Fallback for local dev if default credentials aren't found
        firebase_admin.initialize_app()

db = firestore.client()

NOWPAYMENTS_API_KEY = os.getenv("NOWPAYMENTS_API_KEY")
NOWPAYMENTS_IPN_SECRET = os.getenv("NOWPAYMENTS_IPN_SECRET")

class InvoiceRequest(BaseModel):
    userId: str
    plan: str # "monthly" or "yearly"

@app.get("/")
async def root():
    return {"message": "MorphoLoop Billing API is running"}

@app.post("/api/v1/billing/create-charge")
async def create_charge(request: InvoiceRequest):
    """
    Generates a secure crypto payment intent for either $1 or $5.
    """
    if not NOWPAYMENTS_API_KEY:
        raise HTTPException(status_code=500, detail="NOWPayments API key not configured")

    # Define flat rate tiers
    if request.plan == "yearly":
        amount = 5.00
        desc = "MorphoLoop - 1 Year Flat Subscription"
    elif request.plan == "monthly":
        amount = 1.00
        desc = "MorphoLoop - 1 Month Subscription"
    else:
        raise HTTPException(status_code=400, detail="Invalid plan type chosen.")

    # Request payload for NOWPayments API
    payload = {
        "price_amount": amount,
        "price_currency": "usd",
        "order_id": f"{request.userId}_{int(datetime.utcnow().timestamp())}",
        "order_description": desc,
        # These should be configured via environment variables for different environments
        "ipn_callback_url": os.getenv("IPN_CALLBACK_URL", "https://YOUR-HF-SPACE-URL.hf.space/api/v1/billing/webhook"),
        "success_url": os.getenv("SUCCESS_URL", "https://YOUR-FIREBASE-APP.web.app/billing/success"),
        "cancel_url": os.getenv("CANCEL_URL", "https://YOUR-FIREBASE-APP.web.app/billing/cancel")
    }

    headers = {
        "x-api-key": NOWPAYMENTS_API_KEY,
        "Content-Type": "application/json"
    }

    async with httpx.AsyncClient() as client:
        # We invoke their Invoice API to give the user a clean visual UI to choose BTC, ETH, LTC, etc.
        response = await client.post("https://api.nowpayments.io/v1/invoice", json=payload, headers=headers)
        
        if response.status_code != 201:
            print(f"NOWPayments Error: {response.text}")
            raise HTTPException(status_code=500, detail="Failed to initialize payment gateway session.")
        
        data = response.json()
        return {
            "paymentUrl": data.get("invoice_url"),
            "orderId": payload["order_id"]
        }


@app.post("/api/v1/billing/webhook")
async def payment_webhook(req: Request):
    """
    Automated Webhook: Fires instantly when crypto transaction confirms on-chain.
    Updates the specific user's Firestore profile to Active.
    """
    # Note: In a production environment, you should verify the NOWPayments signature
    # using NOWPAYMENTS_IPN_SECRET and the 'x-nowpayments-sig' header.
    
    data = await req.json()
    
    # Extract structural order codes we injected earlier
    order_id = data.get("order_id", "")
    payment_status = data.get("payment_status", "")
    
    if not order_id or payment_status != "finished":
        return {"status": "ignored", "reason": "Transaction not completed yet."}

    # Split our custom injected user identification string
    user_id = order_id.split("_")[0]
    price_amount = float(data.get("price_amount", 0))

    # Determine structural interval length from price paid
    if price_amount >= 5.00:
        days_to_add = 365
        plan_name = "yearly"
    else:
        days_to_add = 30
        plan_name = "monthly"

    # Compute new activation date strings dynamically
    expiration_date = datetime.utcnow() + timedelta(days=days_to_add)

    # Directly commit profile state changes to Firebase Firestore (Instant Activation Loop)
    user_ref = db.collection("users").document(user_id)
    user_ref.update({
        "isTrialPaid": True,
        "planType": plan_name,
        "trialExpiresAt": expiration_date.isoformat() + "Z"
    })

    return {"status": "success", "message": f"User {user_id} tier upgraded successfully."}
