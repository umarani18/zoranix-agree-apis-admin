require('dotenv').config();
const sgMail = require('@sendgrid/mail');
const fs = require('fs').promises;
const path = require('path');

sgMail.setApiKey(process.env.SENDGRID_API_KEY);


const sendEmail = async (email, password, loginKey, agr_id) => {

  //console.log(email, password, loginKey, agr_id);

  try {

    const filePath = path.join(__dirname, '../htmltmpl', 'mail.html');
    let emailHtml = await fs.readFile(filePath, 'utf8');

    // Replace placeholders correctly
    emailHtml = emailHtml.replace(/\${email}/g, email);
    emailHtml = emailHtml.replace(/\${password}/g, password);
    emailHtml = emailHtml.replace(/\${loginKey}/g, loginKey);
    emailHtml = emailHtml.replace(/\${agr_id}/g, agr_id);

    const msg = {
      to: email,
      from: 'no-reply@agreeupon.ai',
      subject: 'Password for your account on agreeupon.ai',
      text: `Your password for agreeupon.ai is: ${password}. Your login key is: ${loginKey}`,
      html: emailHtml,
    };

    await sgMail.send(msg);

  } catch (error) {

    console.error('Error sending email:', error.response ? error.response.body : error);

  }

};



const customEmail = async (fname, subject, email, password, loginKey) => {

  try {

    const filePath = path.join(__dirname, '../htmltmpl', 'global.html');
    let emailHtml = await fs.readFile(filePath, 'utf8');

    let message = `Hello ${fname}, <br/><br/>`;

    if (loginKey) {
      message += `<div style='text-align:center'><h1>Verify your email address</h1></div>`;
      message += `<a href='https://agreeupon.ai/auth/verify-account?key=${loginKey}'>`;
      message += `<div style='background-color: black; padding:20px;color:#fff;text-align:center'>Click to verify & login</div>`;
      message += `</a> <br/>`;
      message += `<span style='color:grey'>Click the button above or copy the link below:</span> <br/>`;
      message += `https://agreeupon.ai/auth/verify-account?key=${loginKey} <br/><br/><br/>`;
    }

    message += `<div style='margin-bottom:10px'><b>Your login credentials:-</b></div>`;
    message += `<div style='margin-bottom:5px'><b>WebLink:</b> <a href='https://agreeupon.ai'>AgreeUpon.ai</a></div>`;
    message += `<div style='margin-bottom:5px'><b>Username:</b> ${email} </div>`;
    message += `<div style='margin-bottom:5px'><b>Password:</b> ${password} </div><br/><br/>`;

    message += `<div style='margin-bottom:5px;color:grey'>If you did not request this email, there's nothing to worry about - you may safely ignore it.</div>`;

    // Replace placeholders correctly
    emailHtml = emailHtml.replace(/\${email}/g, email);
    emailHtml = emailHtml.replace(/\${password}/g, password);
    emailHtml = emailHtml.replace(/\${message}/g, message);

    const msg = {
      to: email,
      from: 'no-reply@agreeupon.ai',
      subject: subject,
      text: `Your password for agreeupon.ai is: ${password}. ${loginKey ? `Your login key is: ${loginKey}` : ''}`,
      html: emailHtml,
    };

    await sgMail.send(msg);

  } catch (error) {

    //console.error('Error sending email:', error.response ? error.response.body : error);

  }

};




const activatePrtAndAgrEmail = async (fname, subject, email, agrTitle, agrId, loginKey) => {

  //console.log(fname, subject, email, password, loginKey);

  try {

    const filePath = path.join(__dirname, '../htmltmpl', 'global.html');
    let emailHtml = await fs.readFile(filePath, 'utf8');

    message = "Hello " + fname + ", <br/><br/>";

    message += "<div><h3>Verify your email address</h3></div>";
    message += "<a href='https://agreeupon.ai/auth/verify-account?key=" + loginKey + "'>";
    message += "<div style='background-color: black; padding:20px;color:#fff;text-align:center'>Click to verify & login</div>";
    message += "</a> <br/><br/>";
    message += "<span style='color:grey'>Click the button above or copy the link below:</span> <br/>";
    message += "https://agreeupon.ai/auth/verify-account?key=" + loginKey + " <br/><br/><br/><br/>";


    message += "<div>You have been enrolled in the below agreement:-</div>";
    message += "<h2>" + agrTitle + "</h2>";
    message += "<a href='https://agreeupon.ai/init/read-agreement/" + agrId + "'>";
    message += "<div style='background-color: black; padding:20px;color:#fff;text-align:center'>Click to view agreement</div>";
    message += "</a> <br/><br/>";

    message += "<span style='color:grey'>Click the button above or copy the link below:</span> <br/>";
    message += "https://agreeupon.ai/init/read-agreement/" + agrId + " <br/><br/><br/>";


    // Replace placeholders correctly
    emailHtml = emailHtml.replace(/\${email}/g, email);
    emailHtml = emailHtml.replace(/\${message}/g, message);


    const msg = {
      to: email,
      from: 'no-reply@agreeupon.ai',
      subject: subject,
      text: `Welcome to AgreeUpon`,
      html: emailHtml,
    };

    await sgMail.send(msg);


  } catch (error) {

    console.error('Error sending email:', error.response ? error.response.body : error);

  }

};



const addParticipantAmdEmail = async (fname, subject, email, agrTitle, agrId) => {

  try {

    const filePath = path.join(__dirname, '../htmltmpl', 'global.html');
    let emailHtml = await fs.readFile(filePath, 'utf8');

    message = "Hello " + fname + ", <br/><br/>";
    message += "<div>You have been enrolled in the below agreement:-</div><br/>";
    message += "<h2>" + agrTitle + "</h2>";
    message += "<a href='https://agreeupon.ai/init/read-agreement/" + agrId + "'>";
    message += "<div style='background-color: black; padding:20px;color:#fff;text-align:center'>Click to view agreement</div>";
    message += "</a> <br/>";

    message += "<span style='color:grey'>Click the button above or copy the link below:</span> <br/>";
    message += "https://agreeupon.ai/init/read-agreement/" + agrId + " <br/><br/><br/>";

    // Replace placeholders correctly
    emailHtml = emailHtml.replace(/\${email}/g, email);
    emailHtml = emailHtml.replace(/\${message}/g, message);

    const msg = {
      to: email,
      from: 'no-reply@agreeupon.ai',
      subject: subject,
      text: `Welcome to AgreeUpon`,
      html: emailHtml,
    };

    await sgMail.send(msg);

  } catch (error) {

  }

};



const addParticipantEmail = async (fname, subject, email, agrTitle, agrId) => {

  try {

    const filePath = path.join(__dirname, '../htmltmpl', 'global.html');
    let emailHtml = await fs.readFile(filePath, 'utf8');

    message = "Hello " + fname + ", <br/><br/>";
    message += "<div>You have been enrolled in the below agreement:-</div><br/>";
    message += "<h2>" + agrTitle + "</h2>";
    message += "<a href='https://agreeupon.ai/init/read-agreement/" + agrId + "'>";
    message += "<div style='background-color: black; padding:20px;color:#fff;text-align:center'>Click to view agreement</div>";
    message += "</a> <br/>";

    message += "<span style='color:grey'>Click the button above or copy the link below:</span> <br/>";
    message += "https://agreeupon.ai/init/read-agreement/" + agrId + " <br/><br/><br/>";

    // Replace placeholders correctly
    emailHtml = emailHtml.replace(/\${email}/g, email);
    emailHtml = emailHtml.replace(/\${message}/g, message);

    const msg = {
      to: email,
      from: 'no-reply@agreeupon.ai',
      subject: subject,
      text: `Welcome to AgreeUpon`,
      html: emailHtml,
    };

    await sgMail.send(msg);

  } catch (error) {

  }

};





const generalEmail = async (subject, email, sKey, ip) => {

  try {

    const filePath = path.join(__dirname, '../htmltmpl', 'global.html');
    let emailHtml = await fs.readFile(filePath, 'utf8');

    message = " ";
    message += "<div style='margin-bottom:10px'><b>Search Phrase from (" + ip + "):-</b></div>";
    message += "<div style='margin-bottom:5px'>" + sKey + "</div>";

    const msg = {
      to: email,
      from: 'no-reply@agreeupon.ai',
      subject: subject,
      text: `Your password for agreeupon.ai is:`,
      html: message,
    };

    await sgMail.send(msg);

  } catch (err) {
    //console.error('Error sending email:', error.response ? error.response.body : error);

  }


};

const resendVerificatioinEmail = async (fname, email, loginKey) => {

  try {

    const filePath = path.join(__dirname, '../htmltmpl', 'global.html');
    let emailHtml = await fs.readFile(filePath, 'utf8');

    message = "Hello " + fname + ", <br/><br/>";


    message += "<div><h3>Verify your account</h3></div>";
    message += "<a href='https://agreeupon.ai/auth/verify-account?key=" + loginKey + "'>";
    message += "<div style='background-color: black; padding:20px;color:#fff;text-align:center'>Click to verify & login</div>";
    message += "</a> <br/><br/>";
    message += "<span style='color:grey'>Click the button above or copy the link below:</span> <br/>";
    message += "https://agreeupon.ai/auth/verify-account?key=" + loginKey + " <br/><br/><br/><br/>";

    // Replace placeholders correctly
    emailHtml = emailHtml.replace(/\${email}/g, email);
    emailHtml = emailHtml.replace(/\${message}/g, message);


    const msg = {
      to: email,
      from: 'no-reply@agreeupon.ai',
      subject: "Verify your account",
      text: `Welcome to AgreeUpon`,
      html: emailHtml,
    };
    await sgMail.send(msg);


  } catch (error) {
    console.error('Error sending email:', error.response ? error.response.body : error);
  }

}





module.exports = { sendEmail, generalEmail, customEmail, addParticipantEmail, activatePrtAndAgrEmail, addParticipantAmdEmail, resendVerificatioinEmail };
