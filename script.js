const button_daily = document.querySelector(".daily")

button_daily.addEventListener("click", (event) => {
    // console.log("daily", event.target);
    event.target.style.color = "var(--white-)";
    button_weekly.style.color = "var(--purple-500-";
    button_monthly.style.color = "var(--purple-500-";
    fetch('./data.json').then((response) => {
 if(!response.ok) return console.log('Opps! Something went wrong.')

 return response.json();
 }).then((data) => {
    // work section
    const title = document.querySelector(".h2-title");
    title.innerHTML = data[0].title;

    const daily_current = document.querySelector(".h3-current");
    daily_current.innerHTML = data[0].timeframes.daily.current + "hrs";

    const daily_previous = document.querySelector(".previous");
    daily_previous.innerHTML = data[0].timeframes.daily.previous;

    // play section
    // console.log(data[1])
    const h2_title_play = document.querySelector(".h2-title-play");
    h2_title_play.innerHTML = data[1].title;

    const h3_current_play = document.querySelector(".h3-current-play");
    h3_current_play.innerHTML = data[1].timeframes.daily.current + "hrs";

    const h3_previous_play = document.querySelector(".previous-play");
    h3_previous_play.innerHTML = data[1].timeframes.daily.previous;

    // study section
    // console.log(data[2]);
    const h2_title_study = document.querySelector(".h2-title-study");
    h2_title_study.innerHTML = data[2].title;

    const h3_current_study = document.querySelector(".h3-current-study");
    h3_current_study.innerHTML = data[2].timeframes.daily.current + "hrs";

    const h3_previous_study = document.querySelector(".previous-study");
    h3_previous_study.innerHTML = data[2].timeframes.daily.previous;

    // exercise section
    // console.log([3])
    const h2_title_exercise = document.querySelector(".h2-title-exercise");
    h2_title_exercise.innerHTML = data[3].title;

    const h3_current_exercise = document.querySelector(".h3-current-exercise");
    h3_current_exercise.innerHTML = data[3].timeframes.daily.current + "hrs";

    const h3_previous_exercise = document.querySelector(".previous-exercise");
    h3_previous_exercise.innerHTML = data[3].timeframes.daily.previous;

    // social section
    // console.log([data[4]]);
    const h2_title_social = document.querySelector(".h2-title-social");
    h2_title_social.innerHTML = data[4].title;

    const h3_current_social = document.querySelector(".h3-current-social");
    h3_current_social.innerHTML = data[4].timeframes.daily.current + "hrs";

    const h3_previous_social = document.querySelector(".previous-social");
    h3_previous_social.innerHTML = data[4].timeframes.daily.previous;

    // self care section
    // console.log(data[5]);
    const h2_title_self_care = document.querySelector(".h2-title-self-care");
    h2_title_self_care.innerHTML = data[5].title;

    const h3_current_self_care = document.querySelector(".h3-current-self-care");
    h3_current_self_care.innerHTML = data[5].timeframes.daily.current + "hrs";

    const h3_previous_self_care = document.querySelector(".previous-self-care");
    h3_previous_self_care.innerHTML = data[5].timeframes.daily.previous;

 });

})

const button_weekly = document.querySelector(".weekly")

button_weekly.addEventListener("click", (event) => {
    // console.log("weekly", event.target);
    event.target.style.color = "var(--white-)";
    button_daily.style.color = "var(--purple-500-";
    button_monthly.style.color = "var(--purple-500-";

    fetch('./data.json').then((response) => {
 if(!response.ok) return console.log('Opps! Something went wrong.')

 return response.json();
 }).then((data) => {
    // work section
    const title = document.querySelector(".h2-title");
    title.innerHTML = data[0].title;

    const weekly_current = document.querySelector(".h3-current");
    weekly_current.innerHTML = data[0].timeframes.weekly.current + "hrs";

    // console.log(data[0].timeframes.weekly.previous);
    const weekly_previous = document.querySelector(".previous");
    weekly_previous.innerHTML = data[0].timeframes.weekly.previous;

    // play section
    // console.log(data[1])
    const h2_title_play = document.querySelector(".h2-title-play");
    h2_title_play.innerHTML = data[1].title;

    const h3_current_play = document.querySelector(".h3-current-play");
    h3_current_play.innerHTML = data[1].timeframes.weekly.current + "hrs";

    const h3_previous_play = document.querySelector(".previous-play");
    h3_previous_play.innerHTML = data[1].timeframes.weekly.previous;


    // study section
    // console.log(data[2]);
    const h2_title_study = document.querySelector(".h2-title-study");
    h2_title_study.innerHTML = data[2].title;

    const h3_current_study = document.querySelector(".h3-current-study");
    h3_current_study.innerHTML = data[2].timeframes.weekly.current + "hrs";

    const h3_previous_study = document.querySelector(".previous-study");
    h3_previous_study.innerHTML = data[2].timeframes.weekly.previous;

    // exercise section
    // console.log([3])
    const h2_title_exercise = document.querySelector(".h2-title-exercise");
    h2_title_exercise.innerHTML = data[3].title;

    const h3_current_exercise = document.querySelector(".h3-current-exercise");
    h3_current_exercise.innerHTML = data[3].timeframes.weekly.current + "hrs";

    const h3_previous_exercise = document.querySelector(".previous-exercise");
    h3_previous_exercise.innerHTML = data[3].timeframes.weekly.previous;

    // social section
    // console.log([data[4]]);
    const h2_title_social = document.querySelector(".h2-title-social");
    h2_title_social.innerHTML = data[4].title;

    const h3_current_social = document.querySelector(".h3-current-social");
    h3_current_social.innerHTML = data[4].timeframes.weekly.current + "hrs";

    const h3_previous_social = document.querySelector(".previous-social");
    h3_previous_social.innerHTML = data[4].timeframes.weekly.previous;

    // self care section
    // console.log(data[5]);
    const h2_title_self_care = document.querySelector(".h2-title-self-care");
    h2_title_self_care.innerHTML = data[5].title;

    const h3_current_self_care = document.querySelector(".h3-current-self-care");
    h3_current_self_care.innerHTML = data[5].timeframes.weekly.current + "hrs";

    const h3_previous_self_care = document.querySelector(".previous-self-care");
    h3_previous_self_care.innerHTML = data[5].timeframes.weekly.previous;


 });

})

const button_monthly = document.querySelector(".monthly")

button_monthly.addEventListener("click", (event) => {
    // console.log("weekly", event.target);
    event.target.style.color = "var(--white-)";
    button_daily.style.color = "var(--purple-500-";
    button_weekly.style.color = "var(--purple-500-";
    
    fetch('./data.json').then((response) => {
 if(!response.ok) return console.log('Opps! Something went wrong.')

 return response.json();
 }).then((data) => {
    // work section
    const title = document.querySelector(".h2-title");
    title.innerHTML = data[0].title;

    const monthly_current = document.querySelector(".h3-current");
    monthly_current.innerHTML = data[0].timeframes.monthly.current + "hrs";

    const monthly_previous = document.querySelector(".previous");
    monthly_previous.innerHTML = data[0].timeframes.monthly.previous;

    // play section
    // console.log(data[1])
    const h2_title_play = document.querySelector(".h2-title-play");
    h2_title_play.innerHTML = data[1].title;

    const h3_current_play = document.querySelector(".h3-current-play");
    h3_current_play.innerHTML = data[1].timeframes.monthly.current + "hrs";

    const h3_previous_play = document.querySelector(".previous-play");
    h3_previous_play.innerHTML = data[1].timeframes.monthly.previous;

    // study section
    // console.log(data[2]);
    const h2_title_study = document.querySelector(".h2-title-study");
    h2_title_study.innerHTML = data[2].title;

    const h3_current_study = document.querySelector(".h3-current-study");
    h3_current_study.innerHTML = data[2].timeframes.monthly.current + "hrs";

    const h3_previous_study = document.querySelector(".previous-study");
    h3_previous_study.innerHTML = data[2].timeframes.monthly.previous;

    // exercise section
    // console.log([3])
    const h2_title_exercise = document.querySelector(".h2-title-exercise");
    h2_title_exercise.innerHTML = data[3].title;

    const h3_current_exercise = document.querySelector(".h3-current-exercise");
    h3_current_exercise.innerHTML = data[3].timeframes.monthly.current + "hrs";

    const h3_previous_exercise = document.querySelector(".previous-exercise");
    h3_previous_exercise.innerHTML = data[3].timeframes.monthly.previous;

    // social section
    // console.log([data[4]]);
    const h2_title_social = document.querySelector(".h2-title-social");
    h2_title_social.innerHTML = data[4].title;

    const h3_current_social = document.querySelector(".h3-current-social");
    h3_current_social.innerHTML = data[4].timeframes.monthly.current + "hrs";

    const h3_previous_social = document.querySelector(".previous-social");
    h3_previous_social.innerHTML = data[4].timeframes.monthly.previous;

    // self care section
    // console.log(data[5]);
    const h2_title_self_care = document.querySelector(".h2-title-self-care");
    h2_title_self_care.innerHTML = data[5].title;

    const h3_current_self_care = document.querySelector(".h3-current-self-care");
    h3_current_self_care.innerHTML = data[5].timeframes.monthly.current + "hrs";

    const h3_previous_self_care = document.querySelector(".previous-self-care");
    h3_previous_self_care.innerHTML = data[5].timeframes.monthly.previous;

 });

})
