# Postman Testing Plan

## 1. Create Incident
- **Method**: `POST`
- **URL**: `http://localhost:5000/api/incidents`
- **Body** (JSON):
```json
{
    "type": "Accident",
    "description": "Car collision at main intersection",
    "lat": 12.9716,
    "lng": 77.5946,
    "mediaUrl": "http://example.com/image.jpg"
}
```
- **Expected Response** (201 Created):
```json
{
    "message": "Incident reported successfully",
    "incident": {
        "type": "Accident",
        "upvotes": 0,
        ...
    }
}
```
- **Note**: Send the same request again quickly to test duplicate detection (Expect 200 OK).

## 2. Get All Incidents
- **Method**: `GET`
- **URL**: `http://localhost:5000/api/incidents`
- **Expected Response** (200 OK):
```json
[
    {
        "_id": "67abcd...",
        "type": "Accident",
        "description": "Car collision at main intersection",
        ...
    }
]
```

## 3. Upvote Incident
- **Method**: `POST`
- **URL**: `http://localhost:5000/api/incidents/<incident_id>/upvote`
- **Expected Response** (200 OK):
```json
{
    "_id": "67abcd...",
    "upvotes": 1,
    ...
}
```

## 4. Update Status (Admin)
- **Method**: `PUT`
- **URL**: `http://localhost:5000/api/incidents/<incident_id>/status`
- **Body** (JSON):
```json
{
    "status": "verified"
}
```
- **Expected Response** (200 OK):
```json
{
    "_id": "67abcd...",
    "status": "verified",
    ...
}
```
