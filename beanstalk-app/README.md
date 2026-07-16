# AWS Elastic Beanstalk Demo Application

A beginner-friendly Node.js and Express application deployed on **AWS Elastic Beanstalk**. This project demonstrates how to package, deploy, update, monitor, and manage a web application using AWS Elastic Beanstalk.

---

## Project Overview

This project was created to learn how AWS Elastic Beanstalk simplifies application deployment.

Instead of manually configuring EC2 instances, web servers, networking, and deployments, Elastic Beanstalk provisions and manages the infrastructure while allowing developers to focus on writing code.

By completing this project, you will learn how to:

- Deploy a Node.js application to AWS
- Create and manage an Elastic Beanstalk environment
- Configure IAM Roles
- Upload application versions
- Monitor application health
- View application logs
- Update an existing deployment
- Terminate AWS resources to avoid charges

---

## Architecture

```text
                Users
                   │
                   ▼
        Elastic Beanstalk Environment
                   │
                   ▼
            EC2 Instance
                   │
                   ▼
         Node.js Express Application
```

---

#  Project Structure

```
eb-demo-app/
│
├── app.js                 # Main application
├── package.json           # Project dependencies
├── Procfile               # Tells Elastic Beanstalk how to start the app
├── README.md
└── .gitignore
```

---

#  Prerequisites

Before beginning, ensure you have:

- AWS Account
- Node.js 18 or later
- npm
- Git
- Visual Studio Code
- AWS Management Console access

Optional:

- AWS CLI

Verify installation:

```bash
node -v
npm -v
git --version
```

---

# Create the Project

Create a new folder.

```bash
mkdir beanstalk-app
```

Move into the folder.

```bash
cd beanstalk-app
```

Initialize npm.



# Install Dependencies

Install Dependencies.

```bash
npm install 
```

# Create the Application

Create:

```
app.js
```

Create:

```
Procfile
```

**Important**

The Procfile must **not** have a file extension.

Example:

```
Procfile
```

Contents:

```
web: node app.js
```

---

![Procfile](Screenshots/IMG_0002.png)

---

# Run the Application Locally

Start the server.

```bash
node app.js
```

Open:

```
http://localhost:8080
```

Verify the application loads successfully.

---

![LOCAL APP](Screenshots/IMG_0001.png)

---

# Package the Application

Elastic Beanstalk requires a ZIP file.

Windows PowerShell:

```powershell
Compress-Archive -Path app.js,package.json,Procfile -DestinationPath eb-demo-app.zip
```

Mac/Linux:

```bash
zip -r eb-demo-app.zip app.js package.json Procfile
```

Do **NOT** include:

```
node_modules
```

Elastic Beanstalk installs dependencies automatically.

---

![LOCAL APP](Screenshots/IMG_0003.png)

---

# Create an Elastic Beanstalk Application

Open:

AWS Console

↓

Elastic Beanstalk

↓

Create Application

Environment Tier

```
Web Server Environment
```

Application Name

```
eb-demo-app
```

Platform

```
Node.js
```

Application Code

```
Upload Code
```

Upload:

```
eb-demo-app.zip
```

---

![UPLOAD](Screenshots/IMG_0004.png)

---

# Configure IAM Roles

Elastic Beanstalk needs permissions to create AWS resources.

Create or select:

## Service Role


```
aws-elasticbeanstalk-service-role
```
Here are the necessary permission required by the beanstalk-service role

![SERVICE ROLE](Screenshots/IMG_0005.png)

## EC2 Instance Profile


```
aws-elasticbeanstalk-ec2-role
```
Here are the necessary permission needed for the beanstalk-ec2 role

![EC2 Instance](Screenshots/IMG_0006.png)

Attach policies such as:

- AWSElasticBeanstalkWebTier
- AWSElasticBeanstalkWorkerTier
- AWSElasticBeanstalkMulticontainerDocker

---

# Launch the Environment

Click

```
Submit
```

or

```
Create
```

AWS will provision:

- EC2
- Security Groups
- Load Balancer (if applicable)
- Auto Scaling
- Monitoring

Deployment usually takes several minutes.

---

![ELASTIC BEANSTALK](Screenshots/IMG_0007.png)

---

# Verify Deployment

When the environment health changes to:

```
Green
```

Click the Environment URL.

Example:

```
http://eb-demo-app-env.eba-8tjv3afk.us-east-1.elasticbeanstalk.com/
```

The application should load successfully.

---

![ELB DASHBOARD](Screenshots/IMG_0008.png)

---

![ELB DASHBOARD](Screenshots/IMG_0009.png)

---

# Health Checks

Navigate to:

Configuration

↓

Instance Traffic and Scaling

↓

Processes

↓

Default Process

Health Check Path

```
/health
```

Save the changes.

---


# Deploying Updates

After modifying the application:

Create another ZIP.

Upload the new version.

Choose:

```
Upload and Deploy
```

Assign a version label.

Example:

```
v2
```

Click

```
Deploy
```

Elastic Beanstalk updates the running application.

---


# Viewing Logs

Open:

Elastic Beanstalk

↓

Environment

↓

Logs

↓

Request Logs

↓

Full Logs

Download the generated log bundle.



---

# Troubleshooting

## Deployment Failed

- Verify your ZIP file contains:

```
app.js
package.json
Procfile
```

- Ensure `node_modules` is **not** included.

---

## Procfile Not Found

The file must be named exactly:

```
Procfile
```

NOT

```
Procfile.txt
```

---

## Health Status is Red

Check:

- Application logs
- Port configuration
- Node.js version
- Startup command

---

## Permission Errors

Verify:

- Service Role
- EC2 Instance Profile
- Attached IAM Policies

---

## Application Won't Load

Check:

- Elastic Beanstalk Events
- Security Groups
- Environment Health
- Logs

---

# Cleaning Up

To avoid AWS charges:

Elastic Beanstalk

↓

Environment

↓

Actions

↓

Terminate Environment

Confirm by typing the environment name.

You can also delete the application after terminating the environment.

---



#  Technologies Used

- Node.js
- Express.js
- AWS Elastic Beanstalk
- Amazon EC2
- IAM
- Visual Studio Code

---

#  What I Learned

Through this project, I learned how to:

- Deploy applications using AWS Elastic Beanstalk
- Configure IAM roles and permissions
- Package Node.js applications for deployment
- Monitor application health
- View deployment logs
- Update deployed applications
- Manage cloud infrastructure using AWS services

---

# Author

**Your Name**

GitHub: https://github.com/mikewills482


---

# License

This project is licensed under the MIT License.