$(document).ready(function (){
// --- CLOCK --- 
    function time(){
        let time = new Date();
        let hour = time.getHours();
        $("#time").text(time.toLocaleTimeString("en-us"));
        
        setInterval(()=>{
            let time = new Date();
            $("#time").text(time.toLocaleTimeString("en-us"));
        },1000)

        if(hour>=5 && hour<=12){
            $("#dayTimeImg").attr("src","Images/goodMorning.jpg");
            $("#dayTimeMsg").text("GOOD MORNING")
        }
        else if(hour>=12 && hour<=17){
            $("#dayTimeImg").attr("src","Images/goodAfternoon.webp");
            $("#dayTimeMsg").text("GOOD AFTERNOON");
        }
        else if(hour>=17 && hour<=20){
            $("#dayTimeImg").attr("src","Images/goodEvening.jpg");
            $("#dayTimeMsg").text("GOOD EVENING");
        }
        else{
            $("#dayTimeImg").attr("src","Images/goodNight.jpg");
            $("#dayTimeMsg").text("GOOD NIGHT");
        }
    }
    time()

// --- Captcha Generation --->
    let captcha="";
    function generateCaptcha(){
        let chars = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        captcha = "";
        for(i=1;i<=6;i++){
            captcha+=chars[Math.floor(Math.random()*chars.length)]
        }
        document.getElementById("captcha").innerText = captcha;
    }
    generateCaptcha();

// --- Password Hide / Show ---> 
    $("#show").click(()=>{
        $("#passwordInput").attr("type","text");
        $("#hide").css("display","block");
        $("#show").css("display","none");
    })
    $("#hide").click(()=>{
        $("#passwordInput").attr("type","password");
        $("#hide").css("display","none");
        $("#show").css("display","block");
    })

// --- Form Validation / submition ---
    $("#emailInput,#nameInput,#ageInput,#passwordInput,#dobInput,#timeInput,#mobileNoInput,#enterCaptcha,#img").on("input" , () =>{
        let email = $("#emailInput").val();
        let emailFormate = /[a-zA-Z0-9]+@[a-zA-Z]+\.[a-zA-Z]{2,4}/;
        let pass = $("#passwordInput").val();
        let PassCondition = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}/;
        let mobile = $("#mobileNoInput").val();
        let mobileCondition = /^[1-9][0-9]{1,9}$/
        let name = $("#nameInput").val();
        let age = $("#ageInput").val();
        let dob = $("#dobInput").val();
        let tob = $("#timeInput").val();
        let gender = $("#male").is(":checked") || $("#female").is(":checked");
        let captchaInput = $("#enterCaptcha").val().trim();
        let generatedCaptcha = $("#captcha").text().trim();
        let imageSelected = $("#img")[0].files[0];

        if(name =="" || age<18 || !emailFormate.test(email) || !PassCondition.test(pass)|| !mobileCondition.test(mobile) || 
        dob=="" || tob=="" || captchaInput != generatedCaptcha || !gender || !imageSelected ){
            $("#submitBtn").prop("disabled", true);
        } else{
            $("#submitBtn").prop("disabled", false);
        }
    })

    // ------ Password Condition Box Show ------->
    $("#passwordInput").hover(
        function (){$("#note").css("display","block")},
        function(){$("#note").css("display","none")}
    )

    // --- Refresh Captcha --->
    $("#refreshCaptcha").click(()=>{
        generateCaptcha();
        $("#submitBtn").prop("disabled",true);
        $("#enterCaptcha").val("")
    })

    // --- Image Preview --->
    $("#img").change(function () {
        let image = $("#img")[0].files[0];

        if(!image){return};
        
        let reader = new FileReader();
        reader.onload = function (){
            let imgData = event.target.result;
            $("#previewImg").attr("src",imgData).show();

            localStorage.setItem("previewImg",imgData);
        }
        reader.readAsDataURL(image);
    });  

    // --- Page Redirection --->
    $("#submitBtn").click(function (){
        window.location.href = "kbc.html"
    })

    let name = $("#nameInput").val();
    localStorage.setItem("username",name);
})

