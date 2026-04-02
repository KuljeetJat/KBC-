$(document).ready(function(){

    let StoredName = localStorage.getItem("username");
    $("#username").text(StoredName);
    let date = new Date();
    let formatedDate = date.toLocaleDateString("en-US");
    $("#date").text(formatedDate)

    function rotateLogo(){
        $("#kbcLogo").css({borderSpacing :0});
        $("#kbcLogo").animate(
            {borderSpacing : 360 },
            {
                step : function(now){
                    $(this).css("transform","rotate(" +now +"deg)");
                },
                duration : 1000,
                easing : "linear",
                complete : rotateLogo
            }
        );
    }
    rotateLogo()


    $("#termsCondition").on("change",()=>{
        if($("#termsCondition").prop("checked")){
            $("#start").prop("disabled",false);
        }else{
            $("#start").prop("disabled",true);
        }   
    })

    $("#quit").click(()=>{
        window.location.href="Register.html"
    })


    $("#start").click(()=>{

    // -- Removes Rules --->
        $("#container").fadeOut();

    // <----------- Play's Start Audio ----------->
        
        $("#startAudio")[0].play();

    // --- Logo Arangement --->
        $("#kbcLogo").animate({
            top : "5%",
            left : "30.5%",
        },500)
    
    // --- Kbc Frame Appear --->
        $("#secondFrame").show();

        $("#secondFrame").animate({
            bottom : "250"
        },2000)

    // --- Start Btn --->
        $("#startBtn").animate({
            height : "30%"
        },3000)
    })

    // --- Question --->
    let index = "";
    let interval = "";
    let correct= "";
    let selected = "";
    let score = 0;
    let prize = 0;
    let lifeLineAudio = $(".lifeLineAudio")[0];
    const questions = [
         {
            question: "Which month has 28 days?",
            options: ["February", "All months", "Only leap years", "No month"],
            correct: 1
        },
        {
            question: "What can be broken but never held?",
            options: ["Glass", "Promise", "Silence", "Secret"],
            correct: 1
        },
        {
            question: "If a plane crashes on the India–Nepal border, where are the survivors buried?",
            options: ["India", "Nepal", "Border", "Survivors are not buried"],
            correct: 3
        },
        {
            question: "What has a head and a tail but no body?",
            options: ["Snake", "Coin", "Lizard", "Worm"],
            correct: 1
        },
        {
            question: "Which is heavier: 1 kg of iron or 1 kg of cotton?",
            options: ["Iron", "Cotton", "Both equal", "Depends on density"],
            correct: 2
        },
        {
            question: "How many seconds are there in a year?",
            options: ["31,536,000", "12", "24", "365"],
            correct: 1
        },
        {
            question: "What increases but never decreases?",
            options: ["Age", "Knowledge", "Experience", "Height"],
            correct: 0
        },
        {
            question: "If you drop a yellow hat into the Red Sea, what does it become?",
            options: ["Yellow", "Red", "Wet", "It sinks"],
            correct: 2
        },
        {
            question: "Which word is spelled incorrectly in every dictionary?",
            options: ["Incorrect", "Incorrectly", "Incorect", "Wrong"],
            correct: 1
        },
        {
            question: "What begins with T, ends with T, and has T in it?",
            options: ["Teapot", "Tent", "Talent", "Tablet"],
            correct: 0
        },
        {
            question: "What runs but never walks?",
            options: ["River", "Time", "Water", "Air"],
            correct: 0
        },
        {
            question: "If you have one and you take one, how many remain?",
            options: ["None", "One", "Infinite", "Depends"],
            correct: 0
        },
        {
            question: "What has a neck but no head?",
            options: ["Bottle", "River", "Shirt", "All of these"],
            correct: 3
        },
        {
            question: "Which is always coming but never arrives?",
            options: ["Train", "Tomorrow", "Future", "Time"],
            correct: 1
        },
        {
            question: "What has keys but can’t open locks?",
            options: ["Piano", "Keyboard", "Map", "Both 1 & 2"],
            correct: 3
        },
        {
            question: "What goes up but never comes down?",
            options: ["Age", "Smoke", "Balloon", "Helium"],
            correct: 0
        },
        {
            question: "If there are 6 apples and you take away 4, how many do you have?",
            options: ["2", "4", "None", "6"],
            correct: 1
        },
        {
            question: "What disappears the moment you say its name?",
            options: ["Silence", "Shadow", "Echo", "Thought"],
            correct: 0
        },
        {
            question: "What can travel around the world while staying in a corner?",
            options: ["Stamp", "Map", "Compass", "Sunlight"],
            correct: 0
        },
        {
            question: "What has many teeth but cannot bite?",
            options: ["Comb", "Chain", "Saw", "Gear"],
            correct: 0
        },
        {
            question: "Which building has the most stories?",
            options: ["Library", "Skyscraper", "Museum", "Parliament"],
            correct: 0
        },
        {
            question: "What gets sharper the more you use it?",
            options: ["Knife", "Brain", "Skills", "Pencil"],
            correct: 1
        },
        {
            question: "If a rooster lays an egg on top of a roof, which side will it fall?",
            options: ["Left", "Right", "Both", "Roosters don't lay eggs"],
            correct: 3
        },
        {
            question: "What has a thumb and four fingers but is not alive?",
            options: ["Glove", "Robot hand", "Toy", "Cloth"],
            correct: 0
        },
        {
            question: "What comes once in a minute, twice in a moment, but never in a thousand years?",
            options: ["M", "Time", "Chance", "Letter O"],
            correct: 0
        },
        {
            question: "What gets wetter as it dries?",
            options: ["Towel", "Sponge", "Clothes", "Air"],
            correct: 0
        },
        {
            question: "You can hold it without using your hands. What is it?",
            options: ["Breath", "Bag", "Umbrella", "Friendship"],
            correct: 0
        },
        {
            question: "What goes through cities but never moves?",
            options: ["Road", "River", "Air", "Cable"],
            correct: 0
        },
        {
            question: "Which word becomes shorter when you add letters to it?",
            options: ["Short", "Small", "Tiny", "Cut"],
            correct: 0
        },
        {
            question: "Which thing has one eye but cannot see?",
            options: ["Needle", "Storm", "Potato", "All of these"],
            correct: 3
        },
        {
            question: "What belongs to you, but others use it more?",
            options: ["Your name", "Your phone", "Your time", "Your work"],
            correct: 0
        },
        {
            question: "What has legs but cannot walk?",
            options: ["Table", "Stool", "Chair", "All of these"],
            correct: 3
        },
        {
            question: "What is full of holes but still holds water?",
            options: ["Sponge", "Net", "Bucket", "Rock"],
            correct: 0
        },
        {
            question: "What gets bigger the more you take away?",
            options: ["Hole", "Shadow", "Debt", "Distance"],
            correct: 0
        },
        {
            question: "What goes out without moving?",
            options: ["Light", "Fear", "Heat", "Air"],
            correct: 0
        },
        {
            question: "If an electric train goes east, where does the smoke go?",
            options: ["East", "West", "Up", "No smoke in electric train"],
            correct: 3
        },
        {
            question: "What can fill a room but takes up no space?",
            options: ["Light", "Air", "Sound", "Heat"],
            correct: 0
        },
        {
            question: "What starts and ends with E but has only one letter?",
            options: ["Envelope", "Eve", "Eye", "Eon"],
            correct: 0
        },
        {
            question: "What has a ring but no finger?",
            options: ["Telephone", "Alarm", "Doorbell", "All of these"],
            correct: 3
        },
        {
            question: "What is always in front of you but can't be seen?",
            options: ["Future", "Air", "Shadow", "Soul"],
            correct: 0
        }
    ];

// <----------------- Starts Test ---------------->
    $("#startTest").click(()=>{

        $(".lifeLineDiv").fadeIn(1000);
        clearInterval(interval);

        $("#opt1,#opt2,#opt3,#opt4").prop("disabled",false);
        $("#opt1,#opt2,#opt3,#opt4").css("background","radial-gradient(white,lightblue)");
        $("#questionNo").text(score+1)

    // <-------- Second clicking sound -------->
        if(score<13){
            setTimeout(()=> {
                let timerSnd = $("#timerAudio")[0];
                timerSnd.pause();
                timerSnd.currentTime=0;
                timerSnd.play();
            },1500)
        }

    // --- Shuts Down Start btn --->
        $("#startBtn").animate({
            height : "0%"
        },2000)

    // --- Life line Appears --->
    $(".lifeLineDiv").animate({
        width : "20%"
    },2000)
    
    // Prize / Question No. --->
        $(".scoreBoard").animate({
            width : "30%",
            paddingLeft : "10px"
        },1000)

    // --- Timer Appear --->
        $("#timerContainer").animate({
            width : "97%"
        },1000)

    // --- Timer --->
        let sec = 45;

        if(score >= 6){
            sec = 60;
        }
        if(score < 13){
            interval = setInterval(()=>{
                $("#timer").text(sec);

                if(sec<10){
                    $("#timer").text("0"+sec).css("color","red");
                    let timerAud = $("#last10SecAudio")[0];
                    timerAud.pause();
                    timerAud.currentTime = 0;
                    timerAud.play();    
                }else{
                    $("#timer").text(sec).css("color","black");
                }

            // --- Redirect When time is Up --->
                if(sec<1){
                    clearInterval(interval);
                    
                    $("#opt1,#opt2,#opt3,#opt4").prop("disabled",true);

                    $("#timerAudio")[0].pause();
                    $("#last10SecAudio")[0].pause();

                    $("#secondFrame").fadeOut(2000);
                    $("#kbcLogo").fadeOut(2000);
                    windo
                }
                sec--
            },1000)
        }
        else{
            $("#timer").text("");
        }
        

    // --- Question Printing --->
        index = Math.floor(Math.random()*questions.length);
        $("#question").text(questions[index].question)

    // --- Option Printing --->
        $("#opt1").text(questions[index].options[0]);
        $("#opt2").text(questions[index].options[1]);
        $("#opt3").text(questions[index].options[2]);
        $("#opt4").text(questions[index].options[3]);


    // --- Shows on Which QUestion You are ---->
        if(score == 0){
            $("#oneThousand").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if(score == 1){
            $("#twoThousand").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 2){
            $("#fiveThousand").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 3){
            $("#tenThousand").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 4){
            $("#twentyThousand").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 5){
            $("#fortyThousand").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 6){
            $("#eightyThousand").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 7){
            $("#oneLakh").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 8){
            $("#threeLakh").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 9){
            $("#sixLakh").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 10){
            $("#twelveLakh").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 11){
            $("#twentyFiveLakh").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 12){
            $("#fiftyLakh").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 13){
            $("#oneCr").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }else if (score == 14){
            $("#sevenCr").css({"background":"radial-gradient(yellow , white)", "color":"black"});
        }
    })

// <--------- Cheking Selected Opt -------------->
    $("#opt1,#opt2,#opt3,#opt4").click(function(){
        
        selected = $(this).text().trim();
        correct = questions[index].correct;
        let correctOption = $("#opt" + (correct+1));

    // <---------- If Right ---------->
        if(selected == questions[index].options[correct]){
            $(this).css("background","radial-gradient(white ,darkgreen)");
            $(".lifeLineDiv").fadeOut(1000);
            $("#Phone").fadeOut(1000)

        // ---------- Gives Sound Effect ---------->
            if(score<=13){
                $("#rightAnsAudio")[0].play()
            }

            $("#timerAudio")[0].pause()
            $("#last10SecAudio")[0].pause()


        // <---- Updating Score ---->
            score++;


        // <-------- Prize light Effect -------->
            if(score == 1){
                $("#oneThousand").css("background","radial-gradient(green , white)");
                $("#startTest").text("Next");
                prize = 1000;
                $("#prizeWon").text(prize);
            }else if(score == 2){
                $("#twoThousand").css("background","radial-gradient(green , white)");
                prize = 2000;
                $("#prizeWon").text(prize);
            }else if (score == 3){
                $("#fiveThousand").css("background","radial-gradient(green , white)");
                prize = 5000;
                $("#prizeWon").text(prize);
            }else if (score == 4){
                $("#tenThousand").css("background","radial-gradient(green , white)");
                prize = "10,000";
                $("#prizeWon").text(prize);
            }else if (score == 5){
                $("#twentyThousand").css("background","radial-gradient(green , white)");
                prize = "20,000";
                $("#prizeWon").text(prize);
            }else if (score == 6){
                $("#fortyThousand").css("background","radial-gradient(green , white)");
                prize = "40,000";
                $("#prizeWon").text(prize);
            }else if (score == 7){
                $("#eightyThousand").css("background","radial-gradient(green , white)");
                prize = "80,000";
                $("#prizeWon").text(prize);
            }else if (score == 8){
                $("#oneLakh").css("background","radial-gradient(green , white)");
                prize = "1,60,000";
                $("#prizeWon").text(prize);
            }else if (score == 9){
                $("#threeLakh").css("background","radial-gradient(green , white)");
                prize = "3,20,000";
                $("#prizeWon").text(prize);
            }else if (score == 10){
                $("#sixLakh").css("background","radial-gradient(green , white)");
                prize = "6,40,000";
                $("#prizeWon").text(prize);
            }else if (score == 11){
                $("#twelveLakh").css("background","radial-gradient(green , white)");
                prize = "12,50,000";
                $("#prizeWon").text(prize);
            }else if (score == 12){
                $("#twentyFiveLakh").css("background","radial-gradient(green , white)");
                prize = "25,00,000";
                $("#prizeWon").text(prize);
            }else if (score == 13){
                $("#fiftyLakh").css("background","radial-gradient(green , white)");
                prize = "50,00,000";
                $("#prizeWon").text(prize);
            }else if (score == 14){
                $("#oneCr").css("background","radial-gradient(green , white)");
                prize = "10,000,000";
                $("#prizeWon").text(prize);
            }
        // ============ Redirect to the Wining Page =============>
            else if (score == 15){
                $("#7CroreAudio")[0].play();
                $("#sevenCr").css("background","radial-gradient(green , white)");
                prize = "70,000,000";
                $("#prizeWon").text(prize);

            // <------ Removes the Current Frame ------------>
                setTimeout(()=>{
                    $("#secondFrame").fadeOut(2000)
                    $("#kbcLogo").fadeOut(2000)
                },2000)
            // <--------- Show's New Frame ------------>
                setTimeout(()=>{
                    $("#resultFrame").fadeIn(2000);
                },3000)

                $("#message").text("--- CONGRATULATION ---")
                $("#prize").text(prize)


            }
            clearInterval(interval)

        // <================= Open's Start btn Again on right Ans =================>
            if(score < 15){
                $("#startBtn").animate({
                    height : "30%"
                },1000)
            }
        
        }
    // <========= If Wrong =========>
        else{

        // ------ Gives SOund Effect ----->
            $("#wrongAnsAudio")[0].play();
            $("#timerAudio")[0].pause()
            $("#last10SecAudio")[0].pause()
        
        // <------ Shows wrong and right ----->
            $(this).css("background","radial-gradient(red,white)");
            correctOption.css("background","radial-gradient(green,white)");

            clearInterval(interval);

            setTimeout(()=>{
                $("#secondFrame").fadeOut(2000)
                $("#kbcLogo").fadeOut(2000)
            },2000);

            setTimeout(()=>{
                    $("#resultFrame").fadeIn(2000);
                },3000)
            $("#message").text("BETTER LUCK NEXT TIME !!")
            $("#prize").text(prize)
            
        }


        $("#opt1,#opt2,#opt3,#opt4").prop("disabled",true);
         questions.splice(index,1);
    })

// ----------------Life LIness--------------->

    // <------ Question Change ------>
    $("#queChange").click(()=>{

        clearInterval(interval);
        lifeLineAudio.pause();
        lifeLineAudio.currentTime = 0;
        lifeLineAudio.play();
        $("#queChange").fadeOut(2000)

    // <----Removes The Privious Question ----->
        questions.splice(index,1);

        // --- Timer --->
        let sec = 45;
        if(score >= 6){
            sec = 60;
        }
        if(score < 13){
            interval = setInterval(()=>{
                $("#timer").text(sec);

                if(sec<10){
                    $("#timer").text("0"+sec).css("color","red");   
                }else{
                    $("#timer").text(sec).css("color","black");
                }

            // --- Redirect When time is Up --->
                if(sec<1){
                    window.location.href="LostPage.html"
                }
                sec--
            },1000)
        }
        else{
            $("#timer").text("");
        }

    // --- Question Printing --->
        index = Math.floor(Math.random()*questions.length);
        $("#question").text(questions[index].question)

    // --- Option Printing --->
        $("#opt1").text(questions[index].options[0]);
        $("#opt2").text(questions[index].options[1]);
        $("#opt3").text(questions[index].options[2]);
        $("#opt4").text(questions[index].options[3]);
    })

    // -------  Audiance Poll ---------------->
    function generateaudiancePoll(correctOpt){

        let poll = {A:0,B:0,C:0,D:0};
        let corectPer = Math.floor(Math.random() * 30) + 50;
        let remainig = 100 - corectPer;

        let a = Math.floor(Math.random() * remainig);
        let b = Math.floor(Math.random() * (remainig - a));
        let c = remainig - a - b;

        let others = [a,b,c];
        let i = 0;

        for(let key in poll){
            if(key == correctOpt){
                poll[key] = corectPer;
            } else{
                poll[key] = others[i++]
            }   
        }
        return poll;
    }
    $("#AudPoll").click(function(){

        lifeLineAudio.pause();
        lifeLineAudio.currentTime = 0;
        lifeLineAudio.play();
        
        $("#AudPoll").fadeOut(1000);

        let correctIndex = questions[index].correct;
        let correctopt = ["A","B","C","D"][correctIndex];

        let poll = generateaudiancePoll(correctopt);

        $("#pollA").text(poll.A +"%");
        $("#pollB").text(poll.B +"%");
        $("#pollC").text(poll.C +"%");
        $("#pollD").text(poll.D +"%");

        $("#AudPollBox").fadeIn(500);
        
        $("#AudPollBox").click(()=>{
            $("#AudPollBox").fadeOut(500);
        })
    })

    // ------- Call a Friend ------------------>
    $("#callAFreind").click(()=>{

        $("#frndAns").text("");

        lifeLineAudio.pause();
        lifeLineAudio.currentTime = 0;
        lifeLineAudio.play();

        correct = questions[index].correct;
        $("#callAFrnd").fadeOut(1000);
        $("#Phone").fadeIn(2000);

        $("#Phone").css({
            borderStyle : "solid",
            borderColor : "lightblue"
        }).animate({
            height : "50px",
            borderWidth : "2px"
        },1000)

        setTimeout(()=>{
            $("#frndAns").text("Your Friend Says :-   " + " "+ questions[index].options[correct])
        },1000)
    })

    // ------- Expert Advice ------------------>
    $("#expertAdvise").click(()=>{
        $("#frndAns").text("");
        correct = questions[index].correct;

        lifeLineAudio.pause();
        lifeLineAudio.currentTime = 0;
        lifeLineAudio.play();
        
        $("#exprtAdvice").fadeOut(1000);
        $("#Phone").fadeIn(2000);

        $("#Phone").css({
            borderStyle : "solid",
            borderColor : "lightblue"
        }).animate({
            height : "50px",
            borderWidth : "2px"
        },1000);

        $("#frndAns").text("Extpert Says the Answer is :- "+" "+ questions[index].options[correct]);

    })

// ------------- QUIT TEST ------------------->
    $("#quitTest").click(()=>{
        window.location.href = "Register.html"
    })

    $("#restart").click(()=>{
        window.location.href = "kbc.html"
    })

})

