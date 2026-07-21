import React, { useEffect, useState } from "react";
import "./dashboard.css";
import Sidebar from "./sidebar";
import axios from "axios";

import {
  FiSearch,
  FiBell,
  FiHelpCircle,
  FiTrendingUp,
  FiCreditCard,
  FiCalendar,
  FiActivity,
} from "react-icons/fi";

function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [dashboard, setDashboard] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    getDashboard();

  }, []);

  const getDashboard = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8000/api/dashboard/${user._id}`

      );
console.log("Dashboard Response:", res.data);
      console.log(res.data);

      setDashboard(res.data);

      setLoading(false);

    }

    catch (err) {

      console.log(err);

      setLoading(false);

    }

  };

  if (loading) {

    return <h2 className="loading">Loading...</h2>;

  }

  return (

    <div className="dashboard-layout">

      <Sidebar />

      <div className="dashboard-content">

        {/* ================= HEADER ================= */}

        <header className="dashboard-header">

          <div className="dashboard-search">

            <FiSearch />

            <input

              type="text"

              placeholder="Search subscriptions..."

            />

          </div>

          <div className="dashboard-right">

            <FiBell className="header-icon" />

            <FiHelpCircle className="header-icon" />

            <div className="dashboard-profile">
{/* 
              <div>

                <h4>

                  {user.name}

                </h4>

                <span>

                  Admin

                </span>

              </div>

              <img

                src="https://i.pravatar.cc/100"

                alt="profile"

              /> */}

            </div>

          </div>

        </header>





        {/* ================= TITLE ================= */}

        <div className="dashboard-title">

          <h1>

            Dashboard Overview

          </h1>

          <p>

            Monitor all subscriptions from one place.

          </p>

        </div>





        {/* ================= CARDS ================= */}

        <div className="stats-grid">

          <div className="stat-card">

            <div className="stat-top">

              <FiActivity />

            </div>

            <p>

              Total Subscriptions

            </p>

            <h2>

              {dashboard?.summary?.totalSubscriptions || 0}

            </h2>

          </div>





          <div className="stat-card">

            <div className="stat-top">

              <FiCreditCard />

            </div>

            <p>

              Monthly Spending

            </p>

            <h2>

              ₹{Math.round(dashboard?.summary?.monthlySpend) || 0}

            </h2>

          </div>





          <div className="stat-card">

            <div className="stat-top">

              <FiTrendingUp />

            </div>

            <p>

              Annual Spending

            </p>

            <h2>

              ₹{dashboard.summary.annualSpend}

            </h2>

          </div>





          <div className="stat-card">

            <div className="stat-top">

              <FiCalendar />

            </div>

            <p>

              Upcoming Renewals

            </p>

            <h2>

              {dashboard.summary.upcomingRenewals}

            </h2>

          </div>

        </div>





        {/* ================= MAIN GRID ================= */}

        <div className="dashboard-main">

          <div className="dashboard-left"></div>          {/* ================= SPENDING TRENDS ================= */}

          <div className="chart-card">

            <div className="chart-header">

              <h3>Spending Trends</h3>

              <div className="chart-tabs">

                <button className="active">

                  6 Months

                </button>

                <button>

                  1 Year

                </button>

              </div>

            </div>

            {/* Replace with Recharts later */}

            <div className="chart-placeholder">

              <div className="chart-line"></div>

            </div>

          </div>



          {/* ================= RECENT ACTIVITY ================= */}

          <div className="activity-card">

            <div className="activity-header">

              <h3>

                Recent Activity

              </h3>

              <span>

                Last 5 Subscriptions

              </span>

            </div>



            {dashboard.recentActivity.length === 0 ? (

              <div className="empty-activity">

                No Activity Found

              </div>

            ) : (

              dashboard.recentActivity.map((item) => (

                <div

                  className="activity-item"

                  key={item._id}

                >

                  <div className="activity-left">

                    <div className="activity-icon">

                      {item.vendor.charAt(0).toUpperCase()}

                    </div>

                    <div>

                      <h4>

                        {item.vendor}

                      </h4>

                      <p>

                        {item.category}

                      </p>

                    </div>

                  </div>



                  <div className="activity-right">

                    <strong>

                      ₹{item.amount}

                    </strong>



                    <small>

                      {

                        new Date(item.createdAt)

                          .toLocaleDateString()

                      }

                    </small>

                  </div>

                </div>

              ))

            )}

          </div>

        </div>



        {/* ================= RIGHT PANEL ================= */}

        <div className="dashboard-right-panel">

          {/* AI CARD */}

          <div className="insight-card">

            <span>

              ✨ AI Insights

            </span>



            <h2>

              Smart Subscription Analysis

            </h2>



            <p>

              You currently have

              {" "}

              <strong>

                {dashboard.summary.totalSubscriptions}

              </strong>

              {" "}

              active subscriptions.

            </p>



            <button>

              View Insights

            </button>

          </div>



          {/* HEALTH */}

          <div className="health-card">

            <h3>

              Subscription Health

            </h3>



            <div className="score-circle">

              <h1>

                {

                  dashboard.summary.totalSubscriptions > 0

                    ? 56

                    : 0

                }

              </h1>



              <span>

                Healthy

              </span>

            </div>



            <div className="score-details">

              <p>

                Monthly Spend

                <span>

                  ₹{dashboard.summary.monthlySpend}

                </span>

              </p>



              <p>

                Annual Spend

                <span>

                  ₹{dashboard.summary.annualSpend}

                </span>

              </p>



              <p>

                Renewals

                <span>

                  {

                    dashboard.summary.upcomingRenewals

                  }

                </span>

              </p>

            </div>

          </div>



          {/* QUICK ACTION */}

          <div className="quick-actions">

            <h3>

              Quick Actions

            </h3>



            <div className="action-grid">

              <button>

                Add Subscription

              </button>



              <button>

                Export Report

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;