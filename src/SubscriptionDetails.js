import React, { useEffect, useState } from "react";
import "./subscriptionDetails.css";
import Sidebar from "./sidebar";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import {
  FiArrowLeft,
  FiBell,
  FiHelpCircle,
  FiEdit2,
  FiTrash2,
  FiSearch,
  FiCalendar,
  FiDollarSign,
  FiClock,
} from "react-icons/fi";

function SubscriptionDetails() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [subscription, setSubscription] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getSubscription();

    }, []);

    const getSubscription = async () => {

        try {

            const res = await axios.get(

                `http://localhost:8000/api/subscription/details/${id}`

            );

            setSubscription(res.data.subscription);

        }

        catch(err){

            console.log(err);

        }

        finally{

            setLoading(false);

        }

    };

    const deleteSubscription = async () => {

        const confirmDelete = window.confirm(

            "Delete this subscription?"

        );

        if(!confirmDelete) return;

        try{

            await axios.delete(

                `http://localhost:8000/api/subscription/delete/${id}`

            );

            navigate("/Subscriptions");

        }

        catch(err){

            alert("Unable to delete subscription.");

        }

    };

    if(loading){

        return <h2>Loading...</h2>;

    }

    if(!subscription){

        return <h2>Subscription Not Found</h2>;

    }

    return(

<div className="details-layout">

<Sidebar/>

<div className="details-content">

{/* ================= HEADER ================= */}

<header className="details-header">

<div className="search-box">

<FiSearch/>

<input
placeholder="Search subscriptions..."
/>

</div>

<div className="header-right">

<FiBell/>

<FiHelpCircle/>

<div className="profile-circle">

S

</div>

</div>

</header>

{/* ================= MOBILE HEADER ================= */}

<div className="mobile-header">

<button
className="back-btn"
onClick={()=>navigate("/Subscriptions")}
>

<FiArrowLeft/>

</button>

<h2>

SubOptimize

</h2>

<div className="profile-circle">

S

</div>

</div>

{/* ================= TOP ================= */}

<div className="subscription-top">

<div className="subscription-info">

<img

src={subscription.logo || "/logos/default.png"}

alt="logo"

className="subscription-logo"

/>

<div>

<h1>

{subscription.vendor}

</h1>

<span className="plan-badge">

{subscription.category}

</span>

<p className="status">

● {subscription.status}

</p>

</div>

</div>

<div className="action-buttons">

<button

className="edit-btn"

onClick={()=>navigate(`/editSubscription/${id}`)}

>

<FiEdit2/>

Edit

</button>

<button

className="delete-btn"

onClick={deleteSubscription}

>

<FiTrash2/>

Delete

</button>

</div>

</div>

{/* ================= SUMMARY ================= */}

<div className="summary-grid">

<div className="summary-card">

<FiDollarSign/>

<span>

Monthly Cost

</span>

<h2>

₹{subscription.amount}

</h2>

</div>

<div className="summary-card">

<FiCalendar/>

<span>

Next Billing

</span>

<h2>

{

new Date(

subscription.renewalDate

).toLocaleDateString()

}

</h2>

</div>

<div className="summary-card">

<FiClock/>

<span>

Billing Cycle

</span>

<h2>

{subscription.billingCycle}

</h2>

</div>

<div className="summary-card">

<FiDollarSign/>

<span>

Status

</span>

<h2>

{subscription.status}

</h2>

</div>

</div>

{/* ================= MAIN START ================= */}

<div className="details-main">

<div className="details-left">
    {/* ===========================
      USAGE ACTIVITY
=========================== */}

<div className="usage-card">

    <div className="card-header">

        <h3>

            Usage Activity

        </h3>

        <button>

            Last 30 Days

        </button>

    </div>

    {/* Replace with Recharts later */}

    <div className="chart-placeholder">

        <p>

            Usage Graph

        </p>

    </div>

</div>





{/* ===========================
      ACTIVITY TIMELINE
=========================== */}

<div className="timeline-card">

    <h3>

        Activity Timeline

    </h3>

    <div className="timeline">

        <div className="timeline-item">

            <div className="timeline-dot active"></div>

            <div>

                <h4>

                    Subscription Created

                </h4>

                <p>

                    {

                        new Date(subscription.createdAt)

                        .toLocaleDateString()

                    }

                </p>

            </div>

        </div>





        <div className="timeline-item">

            <div className="timeline-dot"></div>

            <div>

                <h4>

                    Current Plan

                </h4>

                <p>

                    {

                        subscription.category

                    }

                </p>

            </div>

        </div>





        <div className="timeline-item">

            <div className="timeline-dot"></div>

            <div>

                <h4>

                    Renewal Date

                </h4>

                <p>

                    {

                        new Date(

                            subscription.renewalDate

                        ).toLocaleDateString()

                    }

                </p>

            </div>

        </div>





        <div className="timeline-item">

            <div className="timeline-dot"></div>

            <div>

                <h4>

                    Notes

                </h4>

                <p>

                    {

                        subscription.notes ||

                        "No Notes Added"

                    }

                </p>

            </div>

        </div>

    </div>

</div>

</div>





{/* ===========================
      RIGHT SIDE
=========================== */}

<div className="details-right">

    {/* Vendor Information */}

    <div className="info-card">

        <h3>

            Vendor Information

        </h3>





        <div className="info-row">

            <span>

                Vendor

            </span>

            <strong>

                {

                    subscription.vendor

                }

            </strong>

        </div>





        <div className="info-row">

            <span>

                Category

            </span>

            <strong>

                {

                    subscription.category

                }

            </strong>

        </div>





        <div className="info-row">

            <span>

                Status

            </span>

            <strong>

                {

                    subscription.status

                }

            </strong>

        </div>





        <div className="info-row">

            <span>

                Notes

            </span>

            <strong>

                {

                    subscription.notes ||

                    "--"

                }

            </strong>

        </div>

    </div>





    {/* Contract */}

    <div className="info-card">

        <h3>

            Contract Details

        </h3>





        <div className="info-row">

            <span>

                Billing

            </span>

            <strong>

                {

                    subscription.billingCycle

                }

            </strong>

        </div>





        <div className="info-row">

            <span>

                Monthly Cost

            </span>

            <strong>

                ₹{

                    subscription.amount

                }

            </strong>

        </div>





        <div className="info-row">

            <span>

                Renewal

            </span>

            <strong>

                {

                    new Date(

                        subscription.renewalDate

                    ).toLocaleDateString()

                }

            </strong>

        </div>

    </div>





    {/* AI Suggestion */}

    <div className="tip-card">

        <h3>

            💡 Optimization Tip

        </h3>

        <p>

            Switching to yearly billing could

            reduce your overall subscription

            cost.

        </p>

    </div>

</div>

</div>





{/* ===========================
      MOBILE BUTTONS
=========================== */}

<div className="mobile-actions">

    <button

        className="mobile-edit"

        onClick={()=>

            navigate(`/editSubscription/${id}`)

        }

    >

        <FiEdit2/>

        Edit Plan

    </button>





    <button

        className="mobile-delete"

        onClick={deleteSubscription}

    >

        <FiTrash2/>

        Cancel

    </button>

</div>

</div>

</div>

);

}

export default SubscriptionDetails;