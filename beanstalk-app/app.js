const express = require("express");
const os = require("os");

const app = express();

const PORT = process.env.PORT || 8080;

// Elastic Beanstalk environment variables
const ENV_NAME = process.env.ENV_NAME || "local";
const APP_VERSION = process.env.APP_VERSION || "1.0.0";

app.use(express.json());


// =============================
// Landing Page
// =============================

app.get("/", (req, res) => {

res.send(`

<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>AWS Elastic Beanstalk Dashboard</title>


<style>


* {

margin:0;
padding:0;
box-sizing:border-box;

}



body {

font-family:
"Segoe UI",
Arial,
sans-serif;

background:#000000;

min-height:100vh;

color:white;

display:flex;

justify-content:center;

align-items:center;

padding:40px;

}





.container {

max-width:1100px;

width:100%;

}





/* =========================
   AWS HEADER BOARD
========================= */


.header {


background:

linear-gradient(
145deg,
#101010,
#1d1d1d
);


padding:45px;


border-radius:22px;


border-left:8px solid #ff9900;


box-shadow:

0 15px 45px rgba(0,0,0,.8);


margin-bottom:35px;


text-align:center;


position:relative;


overflow:hidden;


}



.header::before {


content:"";


position:absolute;


top:0;


left:0;


height:3px;


width:100%;


background:

linear-gradient(

90deg,

#ff9900,

#ffffff,

#ff9900

);


}




.header h1 {


font-size:45px;


margin-bottom:15px;


letter-spacing:1px;


}




.aws-title {


color:#ff9900;


}




.cloud-title {


color:white;


}





.header p {


color:#b5b5b5;


font-size:19px;


line-height:1.6;


max-width:700px;


margin:auto;


}




.status {


margin-top:25px;


display:inline-flex;


align-items:center;


gap:12px;


background:#052e16;


color:#4ade80;


padding:12px 25px;


border-radius:40px;


border:1px solid #166534;


font-weight:600;


}





.dot {


width:12px;


height:12px;


background:#22c55e;


border-radius:50%;


box-shadow:

0 0 15px #22c55e;


}





/* =========================
   INFORMATION CARDS
========================= */


.cards {


display:grid;


grid-template-columns:

repeat(auto-fit,minmax(240px,1fr));


gap:20px;


}





.card {


background:


linear-gradient(

145deg,

#111111,

#1a1a1a

);


padding:25px;


border-radius:18px;


border:1px solid #292929;


box-shadow:

0 10px 30px rgba(0,0,0,.7);


transition:.3s;


}




.card:hover {


transform:translateY(-5px);


border-color:#ff9900;


}




.card h3 {


color:#999999;


font-size:14px;


text-transform:uppercase;


letter-spacing:1px;


margin-bottom:15px;


}




.value {


font-size:22px;


font-weight:700;


color:white;


word-break:break-word;


}// =============================
// ENDPOINT SECTION
// =============================


.endpoint-section {


margin-top:35px;


background:

linear-gradient(

145deg,

#111111,

#191919

);


padding:30px;


border-radius:20px;


border:1px solid #292929;


box-shadow:

0 10px 30px rgba(0,0,0,.7);


}




.endpoint-section h2 {


color:#ff9900;


margin-bottom:20px;


font-size:26px;


}





.endpoint {


display:flex;


justify-content:space-between;


align-items:center;


padding:18px 0;


border-bottom:

1px solid #333;


}





.endpoint:last-child {


border-bottom:none;


}





.endpoint strong {


font-size:18px;


}





.endpoint p {


color:#999;


margin-top:5px;


}





.endpoint a {


color:#ff9900;


font-weight:bold;


text-decoration:none;


}





.endpoint a:hover {


color:white;


}





.footer {


text-align:center;


margin-top:35px;


color:#777;


font-size:14px;


}





@media(max-width:700px){


body {


padding:20px;


}



.header h1 {


font-size:32px;


}



.endpoint {


flex-direction:column;


align-items:flex-start;


gap:15px;


}


}



</style>


</head>



<body>



<div class="container">



<div class="header">


<h1>


<span class="aws-title">

☁ AWS Elastic Beanstalk

</span>


<br>


<span class="cloud-title">

Node.js Express Application

</span>


</h1>



<p>

Running securely and reliably on AWS Cloud Infrastructure

</p>




<div class="status">


<span class="dot"></span>


Application Healthy


</div>



</div>






<div class="cards">



<div class="card">

<h3>

Environment

</h3>


<div class="value">

${ENV_NAME}

</div>


</div>






<div class="card">


<h3>

Application Version

</h3>


<div class="value">

${APP_VERSION}

</div>


</div>






<div class="card">


<h3>

Hostname

</h3>


<div class="value">

${os.hostname()}

</div>


</div>






<div class="card">


<h3>

Platform

</h3>


<div class="value">

${os.platform()} ${os.arch()}

</div>


</div>






<div class="card">


<h3>

Node Version

</h3>


<div class="value">

${process.version}

</div>


</div>






<div class="card">


<h3>

Server Port

</h3>


<div class="value">

${PORT}

</div>


</div>




</div>







<div class="endpoint-section">



<h2>

Application Endpoints

</h2>





<div class="endpoint">


<div>

<strong>

Health Check

</strong>


<p>

Used by Elastic Beanstalk to monitor application status.

</p>


</div>


<a href="/health">

/health

</a>


</div>







<div class="endpoint">


<div>

<strong>

Instance Information

</strong>


<p>

Displays server hardware and runtime information.

</p>


</div>


<a href="/info">

/info

</a>


</div>







<div class="endpoint">


<div>

<strong>

Environment Configuration

</strong>


<p>

Displays application environment variables.

</p>


</div>


<a href="/env">

/env

</a>


</div>




</div>







<div class="footer">


AWS Elastic Beanstalk Demo Application

<br>

Node.js + Express


</div>




</div>



</body>


</html>


`);

});




// =============================
// Health Check
// =============================


app.get("/health",(req,res)=>{


res.status(200).json({


status:"healthy",


timestamp:new Date().toISOString(),


uptime:`${Math.floor(process.uptime())} seconds`


});


});






// =============================
// Instance Information
// =============================


app.get("/info",(req,res)=>{


res.json({


hostname:os.hostname(),


platform:os.platform(),


architecture:os.arch(),


cpuCount:os.cpus().length,


totalMemory:

`${Math.round(os.totalmem()/1024/1024)} MB`,


freeMemory:

`${Math.round(os.freemem()/1024/1024)} MB`,


nodeVersion:process.version



});


});







// =============================
// Environment Variables
// =============================


app.get("/env",(req,res)=>{


res.json({


ENV_NAME,


APP_VERSION,


PORT,


AWS_REGION:

process.env.AWS_REGION || "not set",


message:

"Environment variables loaded successfully"


});


});







// =============================
// Start Server
// =============================


app.listen(PORT,()=>{


console.log(

`Server running on port ${PORT}`

);


console.log(

`Environment: ${ENV_NAME}`

);


});