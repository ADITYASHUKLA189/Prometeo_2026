# 🎙️ ResQ - 2 Minute Live Demo Script

**Setup:**
1.  Open **Window A** (Left Half): `localhost:3000` -> Click **"Live Feed"**
2.  Open **Window B** (Right Half): `localhost:3000` -> Click **"Report Incident"**
3.  Have a **Mobile Phone** ready (optional) connected to the same network if possible to show cross-device.

---

## 0:00 - Introduction
"Hi, we are **ResQ**. In a crisis, every second counts. Traditional reporting is slow and disjointed. We built a **Real-Time Incident Platform** that crowdsources critical data instantly."

## 0:20 - The Problem (Visual: Empty Feed)
(Point to Window A) "Imagine this is the control center. Right now, it's quiet. But emergencies happen fast."

## 0:30 - Real-Time Reporting
(Go to Window B) "I'm a citizen witnessing a fire. I use the app, it grabs my GPS location automatically."
*   **Action**: Select **Type: Fire**.
*   **Action**: Type: "Large smoke plume visible near the market."
*   **Action**: Click **"Report Incident"**.

## 0:50 - The "Magic" Moment
(Look at Window A immediately)
"Boom. Instantly—without refreshing the page—the incident appears on the Live Feed. This is powered by **WebSockets (Socket.IO)**, pushing data in milliseconds, not polling every minute."

## 1:10 - Verification & Deduplication
(Switch Window B to "Live Feed")
"Now, what if someone else reports the same thing?"
(Click **Upvote** on the incident in Window B)
"Instead of cluttering the feed with duplicates, our backend logic aggregates reports. A user 'Upvoting' or reporting a duplicate simply verifies the original incident. You see the count jump instantly in Window A."

## 1:30 - Admin Resolution
(Switch Window A to **"Admin Panel"**)
"Finally, authorities can manage this."
*   **Action**: Click **"✅ Verify"**.
"The status updates to **Verified** for everyone, instantly. Once the fire is out..."
*   **Action**: Click **"🏁 Resolve"**.
"It's marked resolved."

## 1:50 - Conclusion
"We used **React** for a snappy UI, **Node/Express** for a robust API, and **MongoDB** for geospatial queries. ResQ isn't just a reporting tool; it's a real-time coordination engine. Thank you."
