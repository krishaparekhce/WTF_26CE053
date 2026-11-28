// Client-side validation using HTML5 attributes, JavaScript and Regular Expressions.
const form = document.getElementById("patientForm");
const message = document.getElementById("formMessage");
const today = new Date().toISOString().slice(0,10);
document.getElementById("dob").max = today;
const rules = {
 name: /^[A-Za-z][A-Za-z .'-]{1,49}$/,
 email: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
 mobile: /^[6-9]\d{9}$/,
 password: /^(?=.*[A-Za-z])(?=.*\d).{8,32}$/
};
const get = id => document.getElementById(id).value.trim();
const error = (id, text) => document.getElementById(id).textContent = text;
function clearErrors(){document.querySelectorAll(".error").forEach(x=>x.textContent="");message.textContent="";}
function validate(){
 clearErrors(); let ok=true;
 const name=get("fullName"), email=get("email"), mobile=get("mobile"), dob=get("dob");
 const gender=form.querySelector('input[name="gender"]:checked');
 const password=document.getElementById("password").value, confirm=document.getElementById("confirm").value;
 const report=document.getElementById("report").files[0];
 if(!rules.name.test(name)){error("nameError","Enter a valid name using letters and spaces.");ok=false;}
 if(!rules.email.test(email)){error("emailError","Enter a valid email address.");ok=false;}
 if(!rules.mobile.test(mobile)){error("mobileError","Enter a 10-digit Indian mobile number starting 6-9.");ok=false;}
 if(!dob||dob>today){error("dobError","Choose a valid date; future dates are not allowed.");ok=false;}
 if(!gender){error("genderError","Please select gender.");ok=false;}
 if(!get("blood")){error("bloodError","Please select a blood group.");ok=false;}
 if(get("address").length<8){error("addressError","Address must contain at least 8 characters.");ok=false;}
 if(!rules.password.test(password)){error("passwordError","Use 8-32 characters with at least one letter and one number.");ok=false;}
 if(!confirm||password!==confirm){error("confirmError","Passwords must match.");ok=false;}
 if(report){
   const ext=/\.(pdf|jpe?g|png)$/i;
   const typeOK=["application/pdf","image/jpeg","image/png"].includes(report.type)||ext.test(report.name);
   if(!typeOK||report.size>2*1024*1024){error("fileError","Choose PDF/JPG/PNG file up to 2 MB.");ok=false;}
 }
 if(!document.getElementById("consent").checked){error("consentError","Please confirm the information.");ok=false;}
 return ok;
}
form.addEventListener("submit",event=>{
 event.preventDefault();
 if(!validate()){message.style.color="#b42318";message.textContent="Please correct the highlighted fields.";return;}
 message.style.color="#087e48";
 message.textContent="Registration successful! Demo only: no data was uploaded.";
 form.reset();
});
form.addEventListener("reset",()=>setTimeout(clearErrors,0));
