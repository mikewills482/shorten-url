# AWS Serverless URL Shortener

A lightweight, serverless URL shortener built entirely on AWS. This application allows users to convert long URLs into short, shareable links using AWS Lambda, API Gateway, and Amazon S3 without managing any servers.

---

## Features

* 🔗 Shorten long URLs instantly
* ⚡ Fully serverless architecture
* ☁️ Built using AWS managed services
* 📦 Stores URL mappings in Amazon S3
* 🚀 Fast API powered by AWS Lambda
* 🌐 Static frontend hosted on Amazon S3
* 📊 Optional URL statistics endpoint
* 💰 Low-cost deployment using AWS Free Tier eligible services

---

# Architecture

```
                +------------------+
                |   Web Frontend   |
                |  (Amazon S3)     |
                +--------+---------+
                         |
                         |
                    POST /shorten
                         |
                +--------v---------+
                | API Gateway      |
                |   HTTP API       |
                +--------+---------+
                         |
                         |
                +--------v---------+
                | AWS Lambda       |
                | URL Shortener    |
                +--------+---------+
                         |
            +------------+------------+
            |                         |
            |                         |
   Store URL Mapping          Create Redirect Object
            |                         |
     Amazon S3 Bucket         Amazon S3 Static Website
```

---

# AWS Services Used

* Amazon S3
* AWS Lambda
* Amazon API Gateway (HTTP API)
* AWS IAM
* Amazon CloudWatch Logs

---

# Project Structure

```
aws-url-shortener/
│
├── lambda_function.py
├── index.html
├── README.md
└── assets/
```

---

# Prerequisites

Before deploying the project, ensure you have:

* An AWS account
* AWS Console access
* Basic understanding of:

  * Amazon S3
  * AWS Lambda
  * API Gateway
  * IAM Roles
* Python 3.x
* A text editor

---

# Deployment Guide

## 1. Create the Storage Bucket

Create an S3 bucket to store URL mappings.

![URL Storage](Screenshot/IMG_2011.png)
![URL Storage](Screenshot/IMG_2012.png)

Enable:

* Static Website Hosting
* Public Access (required for redirects)

---

## 2. Create the Frontend Bucket

Create another bucket for hosting the frontend.

![URL Frontend](Screenshot/IMG_2013.png)

Enable:

* Static Website Hosting

Index document:

```
index.html
```
![URL Frontend](Screenshot/IMG_2014.png)

---

## 3. Deploy the Lambda Function

Create a Lambda function.

Configuration:

* Runtime: Python
* Architecture: x86_64

Upload the contents of:

```
lambda_function.py
```
![Lambda](Screenshot/IMG_2015.png)
![Lambda](Screenshot/IMG_2018.png)

---

## 4. Configure Environment Variables

Add the following Lambda environment variables:

| Variable      | Description                         |
| ------------- | ----------------------------------- |
| `BUCKET_NAME` | Storage bucket name                 |
| `BASE_URL`    | Base URL of the S3 website endpoint |


![Variables](Screenshot/IMG_2016.png)
![Variables](Screenshot/IMG_2017.png)


---

## 5. Configure IAM Permissions

Attach an IAM policy that allows the Lambda function to:

* On the url-function-backend on Lambda, click configuration, then click permissions
* On this page, you will see the lambda executor role, click on it and it will take you to IAM
* On the IAM page, click on add permissions, then select attach policies.
* Search for the AmazonS3FullAccess permission and attach it to your Lambda role.


![IAM](Screenshot/IMG_2019.png)
![IAM](Screenshot/IMG_2020.png)

For production deployments, use a least-privilege IAM policy instead of full access.

---

## 6. Create an HTTP API

Create an HTTP API in API Gateway.
![API GATEWAY](Screenshot/IMG_2021.png)

Add Integration
![API GATEWAY](Screenshot/IMG_2022.png)

Routes:

| Method  | Route       | Purpose                 |
| ------- | ----------- | ----------------------- |
| POST    | `/shorten`  | Create short URL        |
| GET     | `/stats`    | Retrieve URL statistics |
| OPTIONS | `/{proxy+}` | Handle CORS             |

![ROUTES](Screenshot/IMG_2023.png)

Enable CORS:

```
Allow-Origin: *

Allow-Methods:
GET
POST
OPTIONS

Allow-Headers:
Content-Type
```
![CORS](Screenshot/IMG_2024.png)

After deployment, copy the API Invoke URL.

![API INVOKE URL](Screenshot/IMG_2025.png)

---

## 7. Deploy the Frontend

Upload:

```
index.html
```

to your frontend bucket.

Grant public read access through a bucket policy.

Then open the S3 Static Website endpoint in your browser.

![FRONTEND](Screenshot/IMG_2026.png)
---

## 8. Configure the Redirect Bucket

Enable public read access on the storage bucket.

Each generated short code is stored as an S3 object configured to redirect visitors to the original destination URL.

![POLICY](Screenshot/IMG_2027.png)

---

# Usage

## Shorten a URL

Request

```bash
curl -X POST \
https://c7x5v1du16.execute-api.us-east-1.amazonaws.com/shorten \
-H "Content-Type: application/json" \
-d '{"url":"https://www.example.com"}'
```

Response

```json
{
  "shortCode": "abc123",
  "shortUrl": "http://url-shortener-storage-140726.s3-website-us-east-1.amazonaws.com/480df13d",
  "originalUrl": "https://www.example.com"
}
```
![Shorten a URL](Screenshot/IMG_2028.png)
---

## Visit the Short URL

Visit Here :  [ShortUrl](http://url-shortener-storage-140726.s3-website-us-east-1.amazonaws.com/480df13d) 

You will automatically be redirected to the original URL.

---

# Frontend

The web interface allows users to:

* Enter a long URL
* Generate a short link
* Copy the generated URL
* Open the shortened link directly

---

# Example Workflow

```
User
   │
   ▼
Enter URL
   │
   ▼
Frontend (S3)
   │
   ▼
API Gateway
   │
   ▼
Lambda
   │
   ▼
Store Mapping in S3
   │
   ▼
Return Short URL
   │
   ▼
User Shares Link
   │
   ▼
Visitor Opens Link
   │
   ▼
S3 Redirect
   │
   ▼
Original Website
```

---

## Troubleshooting

### Common Issues

#### Failed to fetch
**Cause:** CORS is not configured correctly in API Gateway.

**Solution:**
- Verify that CORS is enabled for your API Gateway.
- Ensure the `Access-Control-Allow-Origin` header includes your frontend URL.
- Redeploy the API after making CORS changes.

---

#### Redirect not working
**Cause:** S3 Static Website Hosting is not enabled or the website endpoint is incorrect.

**Solution:**
- Confirm that Static Website Hosting is enabled on the S3 bucket.
- Verify that CloudFront (if used) points to the correct S3 website endpoint.
- Check that the short URL resolves to the expected object.

---

#### Empty bucket
**Cause:** The Lambda function does not have permission to write to the S3 bucket.

**Solution:**
- Verify that the Lambda execution role includes the required S3 permissions:
  - `s3:PutObject`
  - `s3:GetObject`
  - `s3:ListBucket` (if applicable)
- Check CloudWatch Logs for any access-related errors.

---

#### Access Denied when clicking a short link
**Cause:** The S3 bucket or object is not publicly accessible.

**Solution:**
- Verify the bucket policy for `url-shortener-data-12345`.
- Ensure **Block Public Access** is configured appropriately for your deployment.
- Confirm that the object exists and has the correct permissions.

> **Note:** If you're using CloudFront with an Origin Access Control (OAC), keep the bucket private and grant access only to CloudFront instead of making the bucket public.

---

## Debugging Checklist

If you encounter issues, verify the following:

- Review **CloudWatch Logs** for Lambda execution errors.
- Confirm that **API Gateway CORS** settings are correctly configured.
- Inspect the **S3 object metadata** to ensure the redirect configuration is correct.
- Test the API endpoint directly using **Postman** or **curl** to isolate frontend issues.
- Verify that the API Gateway stage has been deployed after any configuration changes.
- If using CloudFront, invalidate the cache after updating website files or redirect objects.

---

# Cleanup

To avoid unnecessary AWS charges:

* Delete the S3 buckets
* Delete the Lambda function
* Delete the API Gateway
* Remove IAM roles and policies if no longer needed

---

# License

This project is licensed under the MIT License.

---

# Author

**Your Name**

GitHub: https://github.com/yourusername
