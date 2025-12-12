 $(function() {

	// ================================
	// USER REGISTRATION
	// ================================
	$("#regsubmit").click(function(){

		var name      = $("#name").val();
		var username  = $("#username").val();
		var password  = $("#password").val();
		var email     = $("#email").val();
		var dataString = 'name='+name+'&username='+username+'&password='+password+'&email='+email;

		$.ajax({
			type:"POST",
			url:"getregister.php",
			data:dataString,
			success:function(data){
				$("#state").html(data);
			}
		});
		return false;
	});


	// ================================
	// USER LOGIN
	// ================================
	$("#loginsubmit").click(function(){

		var email     = $("#email").val();
		var password  = $("#password").val();
		var dataString = 'email='+email+'&password='+password;

		$.ajax({
			type:"POST",
			url:"getlogin.php",
			data:dataString,
			success:function(data){

				if ($.trim(data) == "empty") {
					$(".empty").show().delay(4000).fadeOut();
				}else if($.trim(data) == "disable") {
					$(".disable").show().delay(4000).fadeOut();
				}else if($.trim(data) == "error"){
					$(".error").show().delay(4000).fadeOut();
				}else{
					window.location = "exam.php";
				}

			}
		});
		return false;
	});


	// ================================
	// 🚨 TIMER CODE FOR EXAM PAGE
	// ================================
	if ($("#timer").length > 0) {  

		let timeLeft = 120; // 2 minutes

		let timer = setInterval(function () {

			let minutes = Math.floor(timeLeft / 60);
			let seconds = timeLeft % 60;

			if (seconds < 10) seconds = "0" + seconds;

			$("#timer").text(minutes + ":" + seconds);

			timeLeft--;

			// When time finishes
			if (timeLeft < 0) {
				clearInterval(timer);
				alert("Time is up!");
				$("#examForm").submit();
			}

		}, 1000);
	}

}); 
