
$(document).ready(function(){
	// Place ID's of all required fields here.
	required = ["s"];
	required1 = ["username","email","password","master_policy_number","unique_schedule","name","address","phone",
	"dob","suid","sname","saddress","semail","sphone","auid","aname","aaddress",
	"aemail","aphone","abankdetails","visa","visa_start","visa_end","policy_inception_date","policy_expiry_date","total_premium_KWD",
	"ocp_code","puid","provider_address","p_phone","p_email","p_bank_ac","p_approved_price_list","agreed_provider_disc_level","house_entry_date","house_exit_date","house_daily_rate","house_phone","house_email","house_postal_address","certificate"];
	// If using an ID other than #email or #error then replace it here
	verification = $("#captcha");
	captchaerror = "Enter Code.";
	phone = $("#phone");
	email = $("#email");
	errornotice = $("#error");
	
	// The text to show up within a field when it is incorrect
	emptyerror = "Please fill out this field.";
	phoneerror = "Please enter a valid phone.";
	emailerror = "Please enter a valid e-mail.";

	$("#searchform").submit(function(){	
		//Validate required fields
	 
	
		for (i=0;i<required.length;i++) {
			var input = $('#'+required[i]);
			if ((input.val() == "") || (input.val() == emptyerror)) {
				input.addClass("error");
				/*input.val(emptyerror);*/
				input.attr("placeholder", emptyerror);
				errornotice.slideDown(750);
			} else {
				input.removeClass("error");
			}
		}
		if (!/^([0-9])/.test(phone.val())) {
			phone.addClass("error");
			/*phone.val(phoneerror);*/
			phone.attr("placeholder", phoneerror);
		}
		
		// Validate the e-mail.
		if (!/^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/.test(email.val())) {
			email.addClass("error");
			/*email.val(emailerror);*/
			email.attr("placeholder", emailerror);
		}
		

		

		//if any inputs on the page have the class 'error' the form will not submit
		if ($(":input").hasClass("error")) {
			return false;
		} else {
			errornotice.hide();
			return true;
		}
	});
	
	// Clears any fields in the form when the user clicks on them
	$(":input").focus(function(){		
	   if ($(this).hasClass("error") ) {
			$(this).val("");
			$(this).removeClass("error");
	   }
	});
});	