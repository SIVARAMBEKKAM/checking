import React, { useEffect, useState } from "react";
import "./usage.css";
import Sidebar from "./sidebar";
import axios from "axios";

import {
  FiSearch,
  FiBell,
  FiChevronDown,
  FiCalendar,
  FiTrendingUp,
  FiActivity,
} from "react-icons/fi";

function Usage() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [subscriptions, setSubscriptions] = useState([]);

  const [selectedSubscription, setSelectedSubscription] = useState("");
const [subscription, setSubscription] = useState(null);
  const [summary, setSummary] = useState({

    daysUsed:0,

    averageUsage:0,

    trend:0

  });

  useEffect(()=>{

      loadSubscriptions();

  },[]);



  useEffect(()=>{

      if(selectedSubscription){

          loadUsageSummary();

      }

  },[selectedSubscription]);



  const loadSubscriptions=async()=>{

      try{

          const res=await axios.get(

              `http://localhost:8000/api/subscription/${user._id}`

          );

          setSubscriptions(res.data.subscriptions);
if(res.data.subscriptions.length){

    setSelectedSubscription(res.data.subscriptions[0]._id);

    setSubscription(res.data.subscriptions[0]);

}
          }
      

      catch(err){

          console.log(err);

      }

  };



  const loadUsageSummary=async()=>{

      try{

          const res=await axios.get(

              `http://localhost:8000/api/usage/current/${selectedSubscription}`

          );

          if(res.data.usage){

              setSummary({

                  daysUsed:res.data.usage.daysUsed,

                  averageUsage:4.2,

                  trend:12

              });

          }

      }

      catch(err){

          console.log(err);

      }

  };
{/* ================================
        WEEKLY LOG SECTION
================================ */}

const days = [
  { key: "monday", short: "MON", date: "23" },
  { key: "tuesday", short: "TUE", date: "24" },
  { key: "wednesday", short: "WED", date: "25" },
  { key: "thursday", short: "THU", date: "26" },
  { key: "friday", short: "FRI", date: "27" },
  { key: "saturday", short: "SAT", date: "28" },
  { key: "sunday", short: "SUN", date: "29" }
];

const [weeklyUsage, setWeeklyUsage] = useState({
  monday: false,
  tuesday: false,
  wednesday: false,
  thursday: false,
  friday: false,
  saturday: false,
  sunday: false,
});

const toggleDay = (day) => {
  setWeeklyUsage((prev) => ({
    ...prev,
    [day]: !prev[day],
  }));
};

const resetWeek = () => {
  setWeeklyUsage({
    monday: false,
    tuesday: false,
    wednesday: false,
    thursday: false,
    friday: false,
    saturday: false,
    sunday: false,
  });
};

const saveUsage = async () => {
  try {
    const usedDays = Object.values(weeklyUsage).filter(Boolean).length;

    const today = new Date();

    const firstDay = new Date(today);
    firstDay.setDate(today.getDate() - today.getDay());
    firstDay.setHours(0, 0, 0, 0);

    const lastDay = new Date(firstDay);
    lastDay.setDate(firstDay.getDate() + 6);
    lastDay.setHours(23, 59, 59, 999);

    await axios.post(
      "http://localhost:8000/api/usage/save",
      {
        userId: user._id,
        subscriptionId: selectedSubscription,
        weekStart: firstDay,
        weekEnd: lastDay,
        daysUsed: usedDays,
        usage: weeklyUsage,
      }
    );

    alert("Weekly Usage Saved");

    loadUsageSummary();

  } catch (err) {
    console.log(err);
    alert("Unable to Save Usage");
  }
};
const options = {

    month:"short"

};


 const getCurrentWeek = () => {

    const today = new Date();

    // Monday as first day of week
    const day = today.getDay();

    const diff = day === 0 ? -6 : 1 - day;

    const monday = new Date(today);

    monday.setDate(today.getDate() + diff);const subscriptionEnd = subscription
    ? new Date(subscription.renewalDate)
    : null;

    const week = [];

    const dayNames = [
        "MON",
        "TUE",
        "WED",
        "THU",
        "FRI",
        "SAT",
        "SUN"
    ];

    const keys = [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday"
    ];

    for(let i=0;i<7;i++){

        const current = new Date(monday);

        current.setDate(monday.getDate()+i);

        week.push({

            key:keys[i],

            short:dayNames[i],

            date:current.getDate(),

            fullDate:current,
disabled:

subscriptionEnd

?

current > subscriptionEnd

:

false

        });

    }

    return week;

};

const weekDays = getCurrentWeek();
const firstDate = weekDays[0].fullDate;

const lastDate = weekDays[6].fullDate;

const weekRange =

`${firstDate.toLocaleDateString("en-US",options)}
 ${firstDate.getDate()} -
${lastDate.toLocaleDateString("en-US",options)}
 ${lastDate.getDate()}`;
 

  return(

<div className="usage-layout">

<Sidebar/>
    <div className="main-content">
<div className="usage-content">

{/* HEADER */}

<div className="usage-header">

<div className="search-box">

<FiSearch/>

<input

type="text"

placeholder="Search activity or apps..."

/>

</div>

<div className="header-icons">

<FiBell className="icon"/>

<img

src="https://i.pravatar.cc/40"

alt="profile"

className="profile"

/>

</div>

</div>



{/* PAGE HEADER */}

<div className="page-top">

<div>

<h1>

Usage Activity

</h1>

<p>

Monitor and log your subscription interactions to optimize your plan spend.

</p>

</div>



<div className="tracking-box">

<span>

Tracking:

</span>

<select

value={selectedSubscription}

onChange={(e)=>{

    const id = e.target.value;

    setSelectedSubscription(id);

    const selected = subscriptions.find(
        sub => sub._id === id
    );

    setSubscription(selected);

}}

>

{

subscriptions.map((sub)=>(

<option

key={sub._id}

value={sub._id}

>

{sub.vendor}

</option>

))

}

</select>

<FiChevronDown/>

</div>

</div>



{/* STATS */}

<div className="stats-grid">

<div className="stat-card">

<div className="stat-top">

<span>

Days Used This Week

</span>

<FiCalendar/>

</div>

<h2>

{summary.daysUsed}

<span>

/ 7 days</span>

</h2>

<div className="progress">

<div

className="progress-fill"

style={{

width:

`${summary.daysUsed/7*100}%`

}}

></div>

</div>

</div>



<div className="stat-card">

<div className="stat-top">

<span>

Average Weekly Usage

</span>

<FiActivity/>

</div>

<h2>

{summary.averageUsage}

<span>

days/week

</span>

</h2>

<p className="positive">

Stable Growth

</p>

</div>



<div className="stat-card">

<div className="stat-top">

<span>

Usage Trend

</span>

<FiTrendingUp/>

</div>

<h2>

+{summary.trend}%

</h2>

<p className="positive">

vs last week

</p>

</div>

</div>{/* ================================
        WEEKLY LOG CARD
================================ */}

<div className="weekly-section">

<div className="weekly-card">

<div className="weekly-header">

<div>

<h2>

Weekly Log

</h2>

<p>
<p>{weekRange}</p>

</p>

</div>

<div className="weekly-buttons">

<button
className="reset-btn"
onClick={resetWeek}
>

Reset Week

</button>

<button
className="save-btn"
onClick={saveUsage}
>

Save Usage

</button>

</div>

</div>

<div className="days-grid">

{

weekDays.map((day)=>(

<div
key={day.key}
className="day-item"
>

<span className="day-name">

{day.short}

</span>

<div

className={
day.disabled

?

"day-circle disabled"

:

weeklyUsage[day.key]

?

"day-circle active"

:

"day-circle"

}

onClick={()=>{

    if(day.disabled) return;

    toggleDay(day.key);

}}
>

{

weeklyUsage[day.key]

?

"✓"

:

"+"

}

</div>

<span className="day-date">

{day.date}

</span>

</div>

))

}

</div>

<div className="usage-tip">

<div className="tip-icon">

ℹ

</div>

<p>

Tip: Logging your weekly activity helps SubOptimize
recommend whether you should keep, downgrade,
or cancel your subscription.

</p>

</div>

</div>

<div className="recent-card">

<h3>

RECENT ADJUSTMENTS

</h3>

<div className="recent-item">

<div className="recent-icon success">

✓

</div>

<div>

<h4>

Log Confirmed

</h4>

<p>

Wednesday usage updated

</p>

</div>

</div>

<div className="recent-item">

<div className="recent-icon purple">

↺

</div>

<div>

<h4>

Plan Switch Suggestion

</h4>

<p>

Based on the last 4 weeks

</p>

</div>

</div>

<div className="optimization-card">

<div className="overlay">

<h4>

Optimization Hint

</h4>

<h2>

Save ₹120/month

</h2>

<p>

Based on your weekly activity

</p>

<button>

Apply Suggestion

</button>

</div>

</div>

</div>

</div>
{/* ===========================================
        BOTTOM ANALYTICS SECTION
=========================================== */}

<div className="bottom-grid">

    {/* Historical Frequency */}

    <div className="history-card">

        <div className="card-header">

            <div>

                <h2>Historical Frequency</h2>

                <p>Last 8 weeks</p>

            </div>

            <button className="view-btn">

                View Report

            </button>

        </div>

        <div className="history-chart">

            {[5,7,4,6,3,5,7,6].map((value,index)=>(

                <div
                    key={index}
                    className="bar-group"
                >

                    <div
                        className="bar"
                        style={{
                            height:`${value*22}px`
                        }}
                    ></div>

                    <span>

                        W{index+1}

                    </span>

                </div>

            ))}

        </div>

    </div>




    {/* Weekly Trend */}

    <div className="trend-card">

        <div className="card-header">

            <div>

                <h2>

                    Weekly Usage Trend

                </h2>

                <p>

                    Previous four weeks

                </p>

            </div>

        </div>

        <div className="trend-list">

            <div className="trend-row">

                <span>

                    Week 1

                </span>

                <div className="progress-line">

                    <div
                        style={{width:"80%"}}
                        className="line-fill"
                    ></div>

                </div>

                <strong>

                    6/7

                </strong>

            </div>

            <div className="trend-row">

                <span>

                    Week 2

                </span>

                <div className="progress-line">

                    <div
                        style={{width:"60%"}}
                        className="line-fill"
                    ></div>

                </div>

                <strong>

                    4/7

                </strong>

            </div>

            <div className="trend-row">

                <span>

                    Week 3

                </span>

                <div className="progress-line">

                    <div
                        style={{width:"100%"}}
                        className="line-fill"
                    ></div>

                </div>

                <strong>

                    7/7

                </strong>

            </div>

            <div className="trend-row">

                <span>

                    Week 4

                </span>

                <div className="progress-line">

                    <div
                        style={{width:"45%"}}
                        className="line-fill"
                    ></div>

                </div>

                <strong>

                    3/7

                </strong>

            </div>

        </div>

    </div>

</div>




{/* ===========================================
        AI RECOMMENDATION
=========================================== */}

<div className="recommendation-grid">

<div className="recommendation-card">

<div className="recommendation-top">

<h3>

AI Recommendation

</h3>

<span className="badge">

Moderate Usage

</span>

</div>

<h2>

Keep Subscription

</h2>

<p>

You have used this subscription

5 out of 7 days this week.

Your engagement has remained

consistent for the last month.

</p>

<div className="recommendation-footer">

<div>

<strong>

71%

</strong>

<p>

Usage Score

</p>

</div>

<div>

<strong>

₹129/hr

</strong>

<p>

Estimated Value

</p>

</div>

</div>

</div>





<div className="help-card">

<h3>

Need Help?

</h3>

<p>

Your weekly logs help us

recommend whether to

keep, downgrade or cancel

subscriptions.

</p>

<button>

Learn More

</button>

</div>

</div>

</div>

</div></div>

);

}

export default Usage;