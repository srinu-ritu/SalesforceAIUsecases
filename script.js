// ============================================
// SALESFORCE AI USE CASE EXPLORER - SCRIPT
// ============================================

// Embedded Use Cases Data (100+ Use Cases)
const USE_CASES_DATA = [
    // SALES CLOUD (18 use cases)
    { "id": 1, "module": "Sales Cloud", "role": "Sales Rep", "use_case": "Lead Scoring", "description": "AI ranks leads based on conversion likelihood using historical data patterns", "business_value": "Focus efforts on high-value leads, increase conversion rates by 30-40%", "category": "Productivity" },
    { "id": 2, "module": "Sales Cloud", "role": "Sales Manager", "use_case": "Sales Forecasting", "description": "Predict sales pipeline outcomes and revenue forecast using AI models", "business_value": "Accurate forecasting, better resource allocation, 15% improved accuracy", "category": "Analytics" },
    { "id": 3, "module": "Sales Cloud", "role": "Executive", "use_case": "Win/Loss Analysis", "description": "AI analyzes reasons for won and lost deals from conversation data", "business_value": "Identify patterns, competitive insights, improve sales strategy", "category": "Intelligence" },
    { "id": 4, "module": "Sales Cloud", "role": "Sales Rep", "use_case": "Conversation Intelligence", "description": "Analyze sales calls and emails to identify winning behaviors and coaching opportunities", "business_value": "Improve sales effectiveness, identify best practices, accelerate rep performance", "category": "Productivity" },
    { "id": 5, "module": "Sales Cloud", "role": "Sales Manager", "use_case": "Opportunity Risk Detection", "description": "Identify at-risk opportunities before they close using predictive signals", "business_value": "Proactive deal intervention, reduce lost deals by 20%", "category": "Intelligence" },
    { "id": 6, "module": "Sales Cloud", "role": "Sales Rep", "use_case": "Next Steps Recommendations", "description": "AI suggests next best actions for each opportunity stage", "business_value": "Speed up sales process, improve deal progression", "category": "Productivity" },
    { "id": 7, "module": "Sales Cloud", "role": "Executive", "use_case": "Territory Planning Optimization", "description": "AI recommends optimal sales territory assignments based on growth potential", "business_value": "Maximize territory revenue, improve sales coverage", "category": "Analytics" },
    { "id": 8, "module": "Sales Cloud", "role": "Sales Manager", "use_case": "Quota Recommendations", "description": "AI calculates optimal individual and team quotas based on historical performance", "business_value": "Set achievable targets, improve team motivation and results", "category": "Analytics" },
    { "id": 9, "module": "Sales Cloud", "role": "Sales Rep", "use_case": "Account Intelligence", "description": "Comprehensive AI-powered insights on accounts including growth signals and risks", "business_value": "Identify expansion opportunities, prevent churn", "category": "Intelligence" },
    { "id": 10, "module": "Sales Cloud", "role": "Sales Manager", "use_case": "Deal Sizing Prediction", "description": "Predict optimal deal sizes based on account characteristics and buying patterns", "business_value": "Maximize deal value, improve deal quality", "category": "Analytics" },
    { "id": 11, "module": "Sales Cloud", "role": "Sales Rep", "use_case": "Competitive Intelligence Alert", "description": "AI identifies competitor mentions and market changes affecting your deals", "business_value": "Stay ahead of competition, improve win rates", "category": "Intelligence" },
    { "id": 12, "module": "Sales Cloud", "role": "Executive", "use_case": "Sales Velocity Analysis", "description": "Analyze sales cycle length and identify bottlenecks in your process", "business_value": "Reduce sales cycle by 20-30%, improve operational efficiency", "category": "Analytics" },
    { "id": 13, "module": "Sales Cloud", "role": "Sales Manager", "use_case": "Rep Performance Benchmarking", "description": "Compare individual sales rep performance against peers and best performers", "business_value": "Identify top performers, guide underperforming reps", "category": "Productivity" },
    { "id": 14, "module": "Sales Cloud", "role": "Sales Rep", "use_case": "Contract Compliance Check", "description": "AI reviews contracts for compliance and identifies risks before signing", "business_value": "Reduce legal risk, improve contract terms", "category": "Productivity" },
    { "id": 15, "module": "Sales Cloud", "role": "Sales Manager", "use_case": "Buyer Engagement Scoring", "description": "Score buyer engagement levels to identify most engaged stakeholders", "business_value": "Focus on engaged buyers, improve deal momentum", "category": "Productivity" },
    { "id": 16, "module": "Sales Cloud", "role": "Executive", "use_case": "Revenue Impact Analysis", "description": "Analyze which activities drive revenue and which don't", "business_value": "Optimize sales process, focus on high-impact activities", "category": "Analytics" },
    { "id": 17, "module": "Sales Cloud", "role": "Sales Rep", "use_case": "Meeting Preparation Assistant", "description": "AI provides pre-meeting insights and suggested talking points for customer meetings", "business_value": "Better prepared meetings, improved engagement", "category": "Productivity" },
    { "id": 18, "module": "Sales Cloud", "role": "Sales Manager", "use_case": "Sales Team Attrition Prediction", "description": "Identify sales reps at risk of leaving before they depart", "business_value": "Reduce costly turnover, retain top talent", "category": "Intelligence" },

    // SERVICE CLOUD (18 use cases)
    { "id": 19, "module": "Service Cloud", "role": "Service Rep", "use_case": "Case Classification", "description": "Automatically categorize incoming cases using AI and NLP", "business_value": "Reduce manual routing by 50%, faster case resolution", "category": "Automation" },
    { "id": 20, "module": "Service Cloud", "role": "Service Manager", "use_case": "Intelligent Case Recommendations", "description": "AI recommends solutions and next steps for support agents", "business_value": "Reduce handle time by 25%, improve first contact resolution", "category": "Productivity" },
    { "id": 21, "module": "Service Cloud", "role": "Executive", "use_case": "Customer Sentiment Analysis", "description": "Analyze customer sentiment from support interactions", "business_value": "Monitor customer satisfaction, identify at-risk accounts", "category": "Intelligence" },
    { "id": 22, "module": "Service Cloud", "role": "Service Rep", "use_case": "Knowledge Article Suggestions", "description": "AI recommends relevant knowledge articles to resolve customer issues faster", "business_value": "Faster resolution, reduced escalations", "category": "Productivity" },
    { "id": 23, "module": "Service Cloud", "role": "Service Manager", "use_case": "Case Priority Prediction", "description": "AI automatically assigns priority based on customer value and urgency", "business_value": "Better SLA compliance, improved customer satisfaction", "category": "Automation" },
    { "id": 24, "module": "Service Cloud", "role": "Service Rep", "use_case": "Escalation Prevention", "description": "Predict cases likely to escalate and recommend preventive actions", "business_value": "Reduce escalations by 30%, lower resolution costs", "category": "Productivity" },
    { "id": 25, "module": "Service Cloud", "role": "Executive", "use_case": "Agent Performance Insights", "description": "Analyze agent performance metrics and identify training needs", "business_value": "Improve team performance, reduce quality issues", "category": "Analytics" },
    { "id": 26, "module": "Service Cloud", "role": "Service Manager", "use_case": "Workforce Scheduling Optimization", "description": "AI predicts case volume and optimizes team schedules", "business_value": "Reduce labor costs, improve SLA compliance", "category": "Optimization" },
    { "id": 27, "module": "Service Cloud", "role": "Service Rep", "use_case": "Email Response Suggestions", "description": "AI suggests email responses to common customer inquiries", "business_value": "Faster responses, consistent quality", "category": "Productivity" },
    { "id": 28, "module": "Service Cloud", "role": "Service Manager", "use_case": "Issue Root Cause Analysis", "description": "Identify root causes of recurring issues from support interactions", "business_value": "Reduce recurring issues, improve product quality", "category": "Intelligence" },
    { "id": 29, "module": "Service Cloud", "role": "Executive", "use_case": "Customer Health Score", "description": "Calculate comprehensive health score for each customer based on support metrics", "business_value": "Identify at-risk customers, prevent churn", "category": "Intelligence" },
    { "id": 30, "module": "Service Cloud", "role": "Service Rep", "use_case": "Multi-language Support Translation", "description": "Real-time translation of customer inquiries and support responses", "business_value": "Support global customers, reduce hiring needs for multilingual staff", "category": "Automation" },
    { "id": 31, "module": "Service Cloud", "role": "Service Manager", "use_case": "Skill-Based Routing", "description": "Route cases to agents with best skill match using AI matching", "business_value": "Faster resolution, better customer satisfaction, improved efficiency", "category": "Automation" },
    { "id": 32, "module": "Service Cloud", "role": "Service Rep", "use_case": "Customer Intent Recognition", "description": "Understand customer intent from initial inquiry to route appropriately", "business_value": "Better first-contact resolution, faster service", "category": "Productivity" },
    { "id": 33, "module": "Service Cloud", "role": "Executive", "use_case": "Service Cost Analytics", "description": "Analyze service costs per case type and identify optimization opportunities", "business_value": "Reduce service costs by 20-30%, improve margins", "category": "Analytics" },
    { "id": 34, "module": "Service Cloud", "role": "Service Manager", "use_case": "Premium Support Recommendation", "description": "Identify customers who would benefit from premium support upgrades", "business_value": "Increase revenue, improve customer satisfaction", "category": "Revenue" },
    { "id": 35, "module": "Service Cloud", "role": "Service Rep", "use_case": "Case Automation Suggestions", "description": "Identify repetitive cases that could be automated with chatbots", "business_value": "Reduce manual work, improve efficiency", "category": "Automation" },
    { "id": 36, "module": "Service Cloud", "role": "Service Manager", "use_case": "Quality Assurance Insights", "description": "AI reviews interactions to identify quality issues and training opportunities", "business_value": "Improve service quality, enhance team consistency", "category": "Productivity" },

    // MARKETING CLOUD (18 use cases)
    { "id": 37, "module": "Marketing Cloud", "role": "Marketing Manager", "use_case": "Email Personalization", "description": "AI personalizes email content based on user preferences and behavior", "business_value": "Increase open rates by 25%, improve engagement metrics", "category": "Engagement" },
    { "id": 38, "module": "Marketing Cloud", "role": "Marketing Manager", "use_case": "Optimal Send Time", "description": "AI determines best time to send email for each recipient", "business_value": "Increase open rates by 35%, maximize click-through rates", "category": "Optimization" },
    { "id": 39, "module": "Marketing Cloud", "role": "Executive", "use_case": "Campaign Performance Prediction", "description": "Predict campaign success before launch using AI models", "business_value": "Better budget allocation, increase ROI by 20%", "category": "Analytics" },
    { "id": 40, "module": "Marketing Cloud", "role": "Marketing Manager", "use_case": "Subject Line Optimization", "description": "AI generates and tests subject lines for maximum open rates", "business_value": "Increase open rates by 30-40%, improve engagement", "category": "Optimization" },
    { "id": 41, "module": "Marketing Cloud", "role": "Marketing Manager", "use_case": "Lead Scoring Automation", "description": "Score leads based on engagement and fit for sales handoff", "business_value": "Improve lead quality, accelerate sales process", "category": "Productivity" },
    { "id": 42, "module": "Marketing Cloud", "role": "Executive", "use_case": "Budget Allocation Optimization", "description": "AI recommends optimal budget allocation across campaigns and channels", "business_value": "Maximize ROI, improve campaign efficiency", "category": "Analytics" },
    { "id": 43, "module": "Marketing Cloud", "role": "Marketing Manager", "use_case": "Audience Segmentation", "description": "Create intelligent audience segments for targeted campaigns", "business_value": "Increase relevance, improve conversion rates", "category": "Segmentation" },
    { "id": 44, "module": "Marketing Cloud", "role": "Marketing Manager", "use_case": "Content Recommendations", "description": "Recommend best-performing content for each audience segment", "business_value": "Increase engagement, improve marketing effectiveness", "category": "Optimization" },
    { "id": 45, "module": "Marketing Cloud", "role": "Executive", "use_case": "Attribution Modeling", "description": "Predict touchpoint contribution to conversions across channels", "business_value": "Better understand ROI, optimize marketing spend", "category": "Analytics" },
    { "id": 46, "module": "Marketing Cloud", "role": "Marketing Manager", "use_case": "A/B Test Recommendations", "description": "AI recommends optimal variables to test for maximum impact", "business_value": "Faster optimization, higher conversion gains", "category": "Optimization" },
    { "id": 47, "module": "Marketing Cloud", "role": "Marketing Manager", "use_case": "Customer Lifecycle Journey", "description": "Map optimal marketing journey for each customer lifecycle stage", "business_value": "Increase customer lifetime value, improve retention", "category": "Revenue" },
    { "id": 48, "module": "Marketing Cloud", "role": "Executive", "use_case": "Predictive Analytics Dashboard", "description": "Visualize predicted campaign performance and ROI metrics", "business_value": "Data-driven decision making, faster insights", "category": "Analytics" },
    { "id": 49, "module": "Marketing Cloud", "role": "Marketing Manager", "use_case": "Churn Risk Identification", "description": "Identify high-risk customers and recommend retention campaigns", "business_value": "Reduce churn by 15-20%, improve retention", "category": "Retention" },
    { "id": 50, "module": "Marketing Cloud", "role": "Marketing Manager", "use_case": "Cross-Sell/Upsell Recommendations", "description": "Identify best opportunities for cross-sell and upsell campaigns", "business_value": "Increase revenue per customer, improve lifetime value", "category": "Revenue" },
    { "id": 51, "module": "Marketing Cloud", "role": "Executive", "use_case": "Multi-Channel Orchestration", "description": "Coordinate campaigns across email, SMS, push, and social channels", "business_value": "Consistent messaging, improved conversion rates", "category": "Optimization" },
    { "id": 52, "module": "Marketing Cloud", "role": "Marketing Manager", "use_case": "Behavior Trigger Automation", "description": "Automatically trigger campaigns based on customer behavior", "business_value": "Faster response, higher engagement rates", "category": "Automation" },
    { "id": 53, "module": "Marketing Cloud", "role": "Marketing Manager", "use_case": "Email List Health Monitoring", "description": "AI monitors email list health and predicts bounce/complaint rates", "business_value": "Maintain deliverability, improve sender reputation", "category": "Optimization" },
    { "id": 54, "module": "Marketing Cloud", "role": "Executive", "use_case": "Marketing Mix Modeling", "description": "Model impact of marketing activities on sales outcomes", "business_value": "Optimize spend allocation, maximize ROI", "category": "Analytics" },

    // COMMERCE CLOUD (15 use cases)
    { "id": 55, "module": "Commerce Cloud", "role": "Sales Rep", "use_case": "Product Recommendation", "description": "AI recommends products based on browsing and purchase history", "business_value": "Increase average order value by 20%, improve conversion", "category": "Revenue" },
    { "id": 56, "module": "Commerce Cloud", "role": "Marketing Manager", "use_case": "Dynamic Pricing", "description": "AI adjusts prices in real-time based on demand and inventory", "business_value": "Maximize revenue, improve margins by 15%", "category": "Optimization" },
    { "id": 57, "module": "Commerce Cloud", "role": "Executive", "use_case": "Customer Churn Prediction", "description": "Predict which customers are likely to leave using AI", "business_value": "Proactive retention, save 10-15% of revenue", "category": "Retention" },
    { "id": 58, "module": "Commerce Cloud", "role": "Sales Rep", "use_case": "Personalized Shopping Experience", "description": "Create individualized shopping experiences for each customer", "business_value": "Increase conversion rates by 25%, improve satisfaction", "category": "Engagement" },
    { "id": 59, "module": "Commerce Cloud", "role": "Marketing Manager", "use_case": "Cart Abandonment Recovery", "description": "Identify abandoned carts and send targeted recovery campaigns", "business_value": "Recover 20-30% of abandoned carts, increase revenue", "category": "Revenue" },
    { "id": 60, "module": "Commerce Cloud", "role": "Executive", "use_case": "Inventory Optimization", "description": "Predict demand and optimize inventory levels by product and location", "business_value": "Reduce inventory costs, minimize stockouts", "category": "Optimization" },
    { "id": 61, "module": "Commerce Cloud", "role": "Sales Rep", "use_case": "Product Search Optimization", "description": "AI improves search results to match customer intent", "business_value": "Improve search relevance, increase conversions", "category": "Optimization" },
    { "id": 62, "module": "Commerce Cloud", "role": "Marketing Manager", "use_case": "Customer Lifetime Value Prediction", "description": "Predict CLV for each customer to guide acquisition and retention spending", "business_value": "Optimize marketing spend, improve profitability", "category": "Analytics" },
    { "id": 63, "module": "Commerce Cloud", "role": "Executive", "use_case": "Competitive Pricing Intelligence", "description": "Monitor competitor pricing and recommend adjustments", "business_value": "Maintain competitive positioning, optimize margins", "category": "Intelligence" },
    { "id": 64, "module": "Commerce Cloud", "role": "Sales Rep", "use_case": "Size and Fit Assistant", "description": "AI provides size recommendations to reduce returns", "business_value": "Reduce return rates by 20-30%, improve satisfaction", "category": "Productivity" },
    { "id": 65, "module": "Commerce Cloud", "role": "Marketing Manager", "use_case": "Customer Reviews and Ratings Analysis", "description": "Analyze customer reviews for sentiment and improvement suggestions", "business_value": "Improve product quality, build customer trust", "category": "Intelligence" },
    { "id": 66, "module": "Commerce Cloud", "role": "Executive", "use_case": "Digital Marketing Attribution", "description": "Understand digital touchpoint contribution to online purchases", "business_value": "Optimize digital marketing spend, improve ROI", "category": "Analytics" },
    { "id": 67, "module": "Commerce Cloud", "role": "Sales Rep", "use_case": "Seasonal Trend Forecasting", "description": "Predict seasonal trends and demand patterns", "business_value": "Better inventory planning, improved margins", "category": "Analytics" },
    { "id": 68, "module": "Commerce Cloud", "role": "Marketing Manager", "use_case": "Smart Promotions Engine", "description": "Create personalized promotions for each customer segment", "business_value": "Increase sales without margin erosion, improve efficiency", "category": "Revenue" },
    { "id": 69, "module": "Commerce Cloud", "role": "Executive", "use_case": "Payment Fraud Detection", "description": "AI detects fraudulent transactions in real-time", "business_value": "Reduce fraud losses by 70-80%, protect customers", "category": "Security" },

    // DATA CLOUD (16 use cases)
    { "id": 70, "module": "Data Cloud", "role": "Data Analyst", "use_case": "Churn Prediction", "description": "Unified data model predicts customer churn across all touchpoints", "business_value": "360-degree customer view, prevent revenue loss", "category": "Analytics" },
    { "id": 71, "module": "Data Cloud", "role": "Executive", "use_case": "Customer Segmentation", "description": "AI automatically segments customers for targeted campaigns", "business_value": "Better targeting, increase campaign effectiveness by 40%", "category": "Segmentation" },
    { "id": 72, "module": "Data Cloud", "role": "Sales Manager", "use_case": "Next Best Action", "description": "AI recommends next best action for each customer", "business_value": "Increase engagement, boost conversion rates", "category": "Productivity" },
    { "id": 73, "module": "Data Cloud", "role": "Data Analyst", "use_case": "Data Quality Monitoring", "description": "Continuously monitor and report on data quality issues", "business_value": "Ensure data accuracy, improve decision making", "category": "Administration" },
    { "id": 74, "module": "Data Cloud", "role": "Executive", "use_case": "Customer 360 Insights", "description": "Create comprehensive 360-degree customer views using AI", "business_value": "Unified customer understanding, personalized experiences", "category": "Intelligence" },
    { "id": 75, "module": "Data Cloud", "role": "Data Analyst", "use_case": "Predictive Modeling", "description": "Build AI models to predict customer behaviors and outcomes", "business_value": "Data-driven insights, improved forecasting", "category": "Analytics" },
    { "id": 76, "module": "Data Cloud", "role": "Sales Manager", "use_case": "Lead Quality Scoring", "description": "Score leads based on propensity to convert using unified data", "business_value": "Focus on quality leads, improve conversion rates", "category": "Productivity" },
    { "id": 77, "module": "Data Cloud", "role": "Executive", "use_case": "Customer Lifetime Value", "description": "Calculate CLV across all touchpoints and channels", "business_value": "Better budgeting, optimized customer investment", "category": "Analytics" },
    { "id": 78, "module": "Data Cloud", "role": "Data Analyst", "use_case": "Duplicate Detection and Resolution", "description": "Identify and resolve duplicate customer records", "business_value": "Cleaner data, accurate reporting, effective targeting", "category": "Administration" },
    { "id": 79, "module": "Data Cloud", "role": "Marketing Manager", "use_case": "Campaign Audience Builder", "description": "Build sophisticated audience segments for marketing campaigns", "business_value": "More relevant campaigns, higher conversion rates", "category": "Segmentation" },
    { "id": 80, "module": "Data Cloud", "role": "Executive", "use_case": "Customer Journey Mapping", "description": "Map complete customer journey across all touchpoints", "business_value": "Identify gaps, improve customer experience", "category": "Analytics" },
    { "id": 81, "module": "Data Cloud", "role": "Data Analyst", "use_case": "Real-Time Data Streaming", "description": "Process real-time customer interactions and events", "business_value": "Instant insights, real-time personalization", "category": "Analytics" },
    { "id": 82, "module": "Data Cloud", "role": "Sales Manager", "use_case": "Account-Based Marketing Insights", "description": "Identify high-value accounts and engagement patterns", "business_value": "Focus on strategic accounts, improve close rates", "category": "Intelligence" },
    { "id": 83, "module": "Data Cloud", "role": "Executive", "use_case": "Cohort Analysis", "description": "Analyze customer cohorts to identify trends and patterns", "business_value": "Understand customer behaviors, guide strategy", "category": "Analytics" },
    { "id": 84, "module": "Data Cloud", "role": "Data Analyst", "use_case": "Calculated Insights Engine", "description": "Create custom metrics and KPIs from unified data", "business_value": "Flexible analytics, faster insights", "category": "Analytics" },
    { "id": 85, "module": "Data Cloud", "role": "Marketing Manager", "use_case": "Content Affinity Analysis", "description": "Identify which content resonates with customer segments", "business_value": "Better content strategy, improved engagement", "category": "Intelligence" },

    // CPQ / REVENUE CLOUD (12 use cases)
    { "id": 86, "module": "CPQ / Revenue Cloud", "role": "Sales Rep", "use_case": "Smart Pricing", "description": "AI suggests optimal pricing based on deal configurations and history", "business_value": "Maximize deal value, reduce sales cycle time", "category": "Revenue" },
    { "id": 87, "module": "CPQ / Revenue Cloud", "role": "Sales Manager", "use_case": "Deal Risk Assessment", "description": "AI evaluates deal risk and success probability", "business_value": "Proactive deal management, improve close rates", "category": "Intelligence" },
    { "id": 88, "module": "CPQ / Revenue Cloud", "role": "Sales Rep", "use_case": "Product Bundling Recommendations", "description": "AI recommends optimal product bundles based on customer needs", "business_value": "Increase deal size, improve profitability", "category": "Revenue" },
    { "id": 89, "module": "CPQ / Revenue Cloud", "role": "Sales Manager", "use_case": "Discount Approval Optimization", "description": "AI recommends discount levels while protecting margins", "business_value": "Faster deal closure, maintain profitability", "category": "Revenue" },
    { "id": 90, "module": "CPQ / Revenue Cloud", "role": "Executive", "use_case": "Revenue Predictability", "description": "Forecast revenue with AI predictive models", "business_value": "More accurate forecasts, better planning", "category": "Analytics" },
    { "id": 91, "module": "CPQ / Revenue Cloud", "role": "Sales Rep", "use_case": "Competitive Positioning Analysis", "description": "Compare your offerings against competitors for each deal", "business_value": "Better positioning, improved win rates", "category": "Intelligence" },
    { "id": 92, "module": "CPQ / Revenue Cloud", "role": "Sales Manager", "use_case": "Margin Protection Rules", "description": "AI-powered rules ensure minimum margin thresholds", "business_value": "Protect profitability, maintain healthy margins", "category": "Revenue" },
    { "id": 93, "module": "CPQ / Revenue Cloud", "role": "Executive", "use_case": "Contract Optimization", "description": "Identify contract terms that improve profitability", "business_value": "Better contract terms, improved margins", "category": "Revenue" },
    { "id": 94, "module": "CPQ / Revenue Cloud", "role": "Sales Rep", "use_case": "Configuration Guidance", "description": "AI assists in configuring optimal solutions for customer needs", "business_value": "Better configurations, improved customer satisfaction", "category": "Productivity" },
    { "id": 95, "module": "CPQ / Revenue Cloud", "role": "Sales Manager", "use_case": "Win/Loss Pricing Analysis", "description": "Analyze pricing patterns in won vs lost deals", "business_value": "Optimize pricing strategy, improve win rates", "category": "Analytics" },
    { "id": 96, "module": "CPQ / Revenue Cloud", "role": "Executive", "use_case": "Subscription Revenue Forecasting", "description": "Forecast recurring revenue from subscriptions", "business_value": "Better financial planning, predictable revenue", "category": "Analytics" },
    { "id": 97, "module": "CPQ / Revenue Cloud", "role": "Sales Rep", "use_case": "Renewal Optimization", "description": "AI identifies renewal opportunities and optimal renewal pricing", "business_value": "Increase renewal rates and revenue", "category": "Revenue" },

    // EXPERIENCE CLOUD (12 use cases)
    { "id": 98, "module": "Experience Cloud", "role": "End User", "use_case": "Self-Service AI Chatbot", "description": "AI chatbot answers customer questions and resolves issues automatically", "business_value": "24/7 support, reduce support tickets by 30%", "category": "Automation" },
    { "id": 99, "module": "Experience Cloud", "role": "Manager", "use_case": "Intelligent Content Recommendations", "description": "AI recommends relevant content and resources to users", "business_value": "Increase engagement, improve user experience", "category": "Engagement" },
    { "id": 100, "module": "Experience Cloud", "role": "End User", "use_case": "Personalized Portal Experience", "description": "Customize portal layout and content for each user", "business_value": "Better user satisfaction, increased adoption", "category": "Engagement" },
    { "id": 101, "module": "Experience Cloud", "role": "Manager", "use_case": "Community Moderation AI", "description": "AI assists in moderating community content and identifying spam", "business_value": "Safer communities, reduced moderation workload", "category": "Automation" },
    { "id": 102, "module": "Experience Cloud", "role": "End User", "use_case": "Search Query Optimization", "description": "Improve search results using AI understanding of user intent", "business_value": "Better search experience, faster issue resolution", "category": "Optimization" },
    { "id": 103, "module": "Experience Cloud", "role": "Manager", "use_case": "User Engagement Scoring", "description": "Score user engagement levels to identify at-risk users", "business_value": "Proactive engagement, reduce churn", "category": "Intelligence" },
    { "id": 104, "module": "Experience Cloud", "role": "End User", "use_case": "Context-Aware Help", "description": "Provide contextual help based on where user is in portal", "business_value": "Reduce support tickets, improve user independence", "category": "Productivity" },
    { "id": 105, "module": "Experience Cloud", "role": "Manager", "use_case": "Community Insights Analytics", "description": "Analyze community activity and member behaviors", "business_value": "Better community engagement, improved outcomes", "category": "Analytics" },
    { "id": 106, "module": "Experience Cloud", "role": "End User", "use_case": "Proactive Notification System", "description": "Send relevant notifications based on user behavior and preferences", "business_value": "Increased engagement, better user experience", "category": "Engagement" },
    { "id": 107, "module": "Experience Cloud", "role": "Manager", "use_case": "Member Onboarding Automation", "description": "AI-powered onboarding to guide new members through portal", "business_value": "Faster adoption, better user experience", "category": "Automation" },
    { "id": 108, "module": "Experience Cloud", "role": "End User", "use_case": "Voice/Visual Search", "description": "Enable voice and visual search for better user experience", "business_value": "More accessible search, improved satisfaction", "category": "Engagement" },
    { "id": 109, "module": "Experience Cloud", "role": "Manager", "use_case": "Feedback Analysis", "description": "AI analyzes user feedback to identify improvement areas", "business_value": "Better portal improvements, happier users", "category": "Intelligence" },

    // FIELD SERVICE (13 use cases)
    { "id": 110, "module": "Field Service", "role": "Service Manager", "use_case": "Predictive Maintenance", "description": "AI predicts equipment maintenance needs before failure", "business_value": "Reduce downtime by 40%, decrease emergency calls", "category": "Optimization" },
    { "id": 111, "module": "Field Service", "role": "Service Rep", "use_case": "Route Optimization", "description": "AI optimizes field service technician routes for efficiency", "business_value": "Reduce travel time by 20%, complete more jobs per day", "category": "Optimization" },
    { "id": 112, "module": "Field Service", "role": "Service Manager", "use_case": "Technician Skill Matching", "description": "Match technicians to jobs based on skills and location", "business_value": "Faster resolution, better first-time fix rate", "category": "Optimization" },
    { "id": 113, "module": "Field Service", "role": "Service Rep", "use_case": "Mobile Job Completion Prediction", "description": "Estimate job completion times based on job characteristics", "business_value": "Better scheduling, improved customer satisfaction", "category": "Optimization" },
    { "id": 114, "module": "Field Service", "role": "Service Manager", "use_case": "Appointment Scheduling Optimization", "description": "AI optimizes appointment schedules for efficiency and customer satisfaction", "business_value": "Better utilization, reduced no-shows", "category": "Optimization" },
    { "id": 115, "module": "Field Service", "role": "Service Rep", "use_case": "Parts and Tools Prediction", "description": "Predict needed parts and tools before technician arrives", "business_value": "Reduce return trips by 30%, faster service", "category": "Optimization" },
    { "id": 116, "module": "Field Service", "role": "Executive", "use_case": "Service Territory Analysis", "description": "Optimize service territories for coverage and efficiency", "business_value": "Better coverage, improved service levels", "category": "Analytics" },
    { "id": 117, "module": "Field Service", "role": "Service Manager", "use_case": "Technician Availability Forecasting", "description": "Predict technician availability and capacity", "business_value": "Better resource planning, improved scheduling", "category": "Analytics" },
    { "id": 118, "module": "Field Service", "role": "Service Rep", "use_case": "Customer Location Intelligence", "description": "Analyze customer locations for route planning", "business_value": "Optimized routes, reduced travel time", "category": "Optimization" },
    { "id": 119, "module": "Field Service", "role": "Service Manager", "use_case": "SLA Compliance Prediction", "description": "Predict SLA compliance and alert early if at risk", "business_value": "Proactive management, better SLA performance", "category": "Intelligence" },
    { "id": 120, "module": "Field Service", "role": "Executive", "use_case": "Service Cost Analysis", "description": "Analyze service costs by technician, job type, and location", "business_value": "Cost reduction opportunities, improved profitability", "category": "Analytics" },
    { "id": 121, "module": "Field Service", "role": "Service Rep", "use_case": "Work Order Prioritization", "description": "AI prioritizes work orders based on urgency and efficiency", "business_value": "Better prioritization, improved customer satisfaction", "category": "Optimization" },
    { "id": 122, "module": "Field Service", "role": "Service Manager", "use_case": "Technician Performance Benchmarking", "description": "Compare technician performance metrics and identify top performers", "business_value": "Improve team performance, identify training needs", "category": "Analytics" },

    // TABLEAU / CRM ANALYTICS (12 use cases)
    { "id": 123, "module": "Tableau / CRM Analytics", "role": "Executive", "use_case": "Predictive Analytics Dashboard", "description": "AI-powered visualizations predict business outcomes", "business_value": "Data-driven decision making, faster insights", "category": "Analytics" },
    { "id": 124, "module": "Tableau / CRM Analytics", "role": "Manager", "use_case": "Anomaly Detection", "description": "AI detects unusual patterns in business data automatically", "business_value": "Early warning system, prevent revenue leakage", "category": "Intelligence" },
    { "id": 125, "module": "Tableau / CRM Analytics", "role": "Analyst", "use_case": "Natural Language Queries", "description": "Ask questions in natural language to analyze data", "business_value": "Faster analysis, self-service analytics", "category": "Productivity" },
    { "id": 126, "module": "Tableau / CRM Analytics", "role": "Executive", "use_case": "What-If Analysis", "description": "Model different scenarios to predict potential outcomes", "business_value": "Better planning, proactive decision making", "category": "Analytics" },
    { "id": 127, "module": "Tableau / CRM Analytics", "role": "Manager", "use_case": "Forecasting Dashboard", "description": "Visual forecasting of revenue, pipeline, and outcomes", "business_value": "Better visibility, proactive adjustments", "category": "Analytics" },
    { "id": 128, "module": "Tableau / CRM Analytics", "role": "Analyst", "use_case": "Drill-Down Analysis Recommendations", "description": "AI suggests relevant drill-downs for deeper analysis", "business_value": "Faster root cause analysis, quicker insights", "category": "Analytics" },
    { "id": 129, "module": "Tableau / CRM Analytics", "role": "Executive", "use_case": "KPI Health Monitoring", "description": "Monitor key business KPIs with AI-powered alerts", "business_value": "Proactive issue detection, better governance", "category": "Intelligence" },
    { "id": 130, "module": "Tableau / CRM Analytics", "role": "Manager", "use_case": "Comparative Analysis", "description": "Automatically compare performance across time periods and segments", "business_value": "Identify trends, benchmark performance", "category": "Analytics" },
    { "id": 131, "module": "Tableau / CRM Analytics", "role": "Analyst", "use_case": "Data Storytelling", "description": "AI creates narrative descriptions of data insights", "business_value": "Better communication, actionable insights", "category": "Productivity" },
    { "id": 132, "module": "Tableau / CRM Analytics", "role": "Executive", "use_case": "Executive Summary Generation", "description": "Auto-generate executive summaries from complex dashboards", "business_value": "Faster decision making, better communications", "category": "Analytics" },
    { "id": 133, "module": "Tableau / CRM Analytics", "role": "Manager", "use_case": "Outlier Analysis", "description": "Identify and explain statistical outliers in data", "business_value": "Find anomalies, prevent errors", "category": "Intelligence" },
    { "id": 134, "module": "Tableau / CRM Analytics", "role": "Analyst", "use_case": "Dashboard Recommendation Engine", "description": "AI recommends relevant dashboards based on user role and context", "business_value": "Self-service analytics, faster access to insights", "category": "Productivity" },

    // PLATFORM (15 use cases)
    { "id": 135, "module": "Platform", "role": "Developer", "use_case": "Apex Code Generation", "description": "AI assists in generating Apex code for custom development", "business_value": "Accelerate development, improve code quality", "category": "Development" },
    { "id": 136, "module": "Platform", "role": "Administrator", "use_case": "Config Recommendation Engine", "description": "AI recommends configuration changes and best practices", "business_value": "Reduce manual work, improve system performance", "category": "Administration" },
    { "id": 137, "module": "Platform", "role": "Developer", "use_case": "Test Case Generation", "description": "AI generates test cases and test data automatically", "business_value": "Faster testing, better code coverage", "category": "Development" },
    { "id": 138, "module": "Platform", "role": "Administrator", "use_case": "System Health Monitoring", "description": "AI monitors org health and predicts performance issues", "business_value": "Prevent outages, maintain performance", "category": "Administration" },
    { "id": 139, "module": "Platform", "role": "Developer", "use_case": "Code Quality Analysis", "description": "AI reviews code for quality, security, and best practices", "business_value": "Better code quality, reduce technical debt", "category": "Development" },
    { "id": 140, "module": "Platform", "role": "Administrator", "use_case": "User Management Optimization", "description": "AI recommends user access levels and permission changes", "business_value": "Better security, enforce principle of least privilege", "category": "Security" },
    { "id": 141, "module": "Platform", "role": "Developer", "use_case": "API Design Assistant", "description": "AI assists in designing secure and scalable APIs", "business_value": "Better API design, faster development", "category": "Development" },
    { "id": 142, "module": "Platform", "role": "Administrator", "use_case": "Data Management Recommendations", "description": "AI recommends data retention and archival policies", "business_value": "Optimize storage, ensure compliance", "category": "Administration" },
    { "id": 143, "module": "Platform", "role": "Developer", "use_case": "Error Pattern Recognition", "description": "AI identifies recurring errors and suggests fixes", "business_value": "Faster debugging, improved stability", "category": "Development" },
    { "id": 144, "module": "Platform", "role": "Administrator", "use_case": "Security Threat Detection", "description": "AI detects potential security threats and suspicious activity", "business_value": "Better security posture, prevent breaches", "category": "Security" },
    { "id": 145, "module": "Platform", "role": "Developer", "use_case": "Performance Optimization", "description": "AI identifies performance bottlenecks and optimization opportunities", "business_value": "Faster apps, improved user experience", "category": "Development" },
    { "id": 146, "module": "Platform", "role": "Administrator", "use_case": "Integration Monitoring", "description": "AI monitors integration health and predicts failures", "business_value": "Prevent integration failures, ensure connectivity", "category": "Administration" },
    { "id": 147, "module": "Platform", "role": "Developer", "use_case": "Dependency Management", "description": "AI tracks and recommends updates for code dependencies", "business_value": "Keep code current, reduce security gaps", "category": "Development" },
    { "id": 148, "module": "Platform", "role": "Administrator", "use_case": "Org Migration Planning", "description": "AI recommends migration strategies and identifies risks", "business_value": "Smoother migrations, reduce downtime risk", "category": "Administration" },
    { "id": 149, "module": "Platform", "role": "Developer", "use_case": "Documentation Auto-Generation", "description": "AI auto-generates documentation from code", "business_value": "Keep documentation current, faster onboarding", "category": "Development" }
];

class UseCaseExplorer {
    constructor() {
        this.allUseCases = [];
        this.filteredUseCases = [];
        this.favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        this.currentModal = null;

        // Ollama configuration
        this.ollamaConfig = {
            baseUrl: localStorage.getItem('ollamaBaseUrl') || 'http://localhost:11434',
            model: localStorage.getItem('ollamaModel') || 'llama3.2'
        };

        this.init();
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    async init() {
        this.loadData();
        this.setupEventListeners();
        this.populateFilters();
        this.applyFilters();
        this.loadDarkMode();

        // Check Ollama availability on startup
        this.checkOllamaStatus();
    }

    loadData() {
        this.allUseCases = USE_CASES_DATA;
    }

    // ============================================
    // EVENT LISTENERS
    // ============================================

    setupEventListeners() {
        document.getElementById('moduleFilter').addEventListener('change', () => this.applyFilters());
        document.getElementById('roleFilter').addEventListener('change', () => this.applyFilters());
        document.getElementById('searchInput').addEventListener('input', () => this.applyFilters());
        document.getElementById('clearFilters').addEventListener('click', () => this.clearFiltersAction());
        document.getElementById('darkModeToggle').addEventListener('click', () => this.toggleDarkMode());
        document.getElementById('ollamaSettingsBtn').addEventListener('click', () => this.showOllamaSettings());
        document.getElementById('saveOllamaSettings').addEventListener('click', () => this.saveOllamaSettings());
        document.getElementById('testOllamaBtn').addEventListener('click', () => this.testOllamaConnection());
        document.getElementById('copyStepsBtn').addEventListener('click', () => this.copyStepsToClipboard());
        document.getElementById('exportPdfBtn').addEventListener('click', () => this.exportToPDF());

        const container = document.getElementById('useCasesContainer');
        container.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-steps') || e.target.closest('.btn-steps')) {
                const button = e.target.classList.contains('btn-steps') ? e.target : e.target.closest('.btn-steps');
                const card = button.closest('.col-lg-4, .col-md-6, .col-sm-12');
                const allCards = Array.from(container.querySelectorAll('.col-lg-4, .col-md-6, .col-sm-12'));
                const index = allCards.indexOf(card);

                if (index !== -1) {
                    const useCase = this.filteredUseCases[index];
                    this.showImplementationSteps(useCase);
                }
            }

            if (e.target.classList.contains('btn-favorite') || e.target.closest('.btn-favorite')) {
                const button = e.target.classList.contains('btn-favorite') ? e.target : e.target.closest('.btn-favorite');
                e.preventDefault();
                const card = button.closest('.col-lg-4, .col-md-6, .col-sm-12');
                const allCards = Array.from(container.querySelectorAll('.col-lg-4, .col-md-6, .col-sm-12'));
                const index = allCards.indexOf(card);

                if (index !== -1) {
                    const useCase = this.filteredUseCases[index];
                    this.toggleFavorite(useCase.id, button);
                }
            }
        });
    }

    // ============================================
    // FILTER POPULATION
    // ============================================

    populateFilters() {
        // Get unique modules
        const modules = [...new Set(this.allUseCases.map(uc => uc.module))].sort();
        const moduleSelect = document.getElementById('moduleFilter');
        modules.forEach(module => {
            const option = document.createElement('option');
            option.value = module;
            option.textContent = module;
            moduleSelect.appendChild(option);
        });

        // Get unique roles
        const roles = [...new Set(this.allUseCases.map(uc => uc.role))].sort();
        const roleSelect = document.getElementById('roleFilter');
        roles.forEach(role => {
            const option = document.createElement('option');
            option.value = role;
            option.textContent = role;
            roleSelect.appendChild(option);
        });
    }

    // ============================================
    // FILTERING & SEARCHING
    // ============================================

    applyFilters() {
        const moduleFilter = document.getElementById('moduleFilter').value;
        const roleFilter = document.getElementById('roleFilter').value;
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();

        this.filteredUseCases = this.allUseCases.filter(useCase => {
            const moduleMatch = !moduleFilter || useCase.module === moduleFilter;
            const roleMatch = !roleFilter || useCase.role === roleFilter;
            const searchMatch = !searchTerm || 
                useCase.use_case.toLowerCase().includes(searchTerm) ||
                useCase.description.toLowerCase().includes(searchTerm) ||
                useCase.module.toLowerCase().includes(searchTerm);

            return moduleMatch && roleMatch && searchMatch;
        });

        this.renderUseCases();
    }

    clearFiltersAction() {
        document.getElementById('moduleFilter').value = '';
        document.getElementById('roleFilter').value = '';
        document.getElementById('searchInput').value = '';
        this.applyFilters();
        this.showToast('Filters cleared', 'info');
    }

    // ============================================
    // RENDERING USE CASES
    // ============================================

    renderUseCases() {
        const container = document.getElementById('useCasesContainer');
        const emptyState = document.getElementById('emptyState');
        const resultCount = document.getElementById('resultCount');

        container.innerHTML = '';
        resultCount.textContent = this.filteredUseCases.length;

        if (this.filteredUseCases.length === 0) {
            emptyState.classList.remove('d-none');
            return;
        }

        emptyState.classList.add('d-none');

        this.filteredUseCases.forEach((useCase, index) => {
            const isFavorite = this.favorites.includes(useCase.id);
            const card = this.createUseCaseCard(useCase, isFavorite);
            container.innerHTML += card;
        });
    }

    createUseCaseCard(useCase, isFavorite) {
        const favoriteClass = isFavorite ? 'active' : '';
        const favoriteIcon = isFavorite ? 'fas fa-star' : 'far fa-star';

        return `
            <div class="col-lg-4 col-md-6 col-sm-12">
                <div class="card use-case-card">
                    <div class="card-header">
                        <h6>${useCase.module}</h6>
                        <span class="card-badge">${useCase.role}</span>
                    </div>
                    <div class="card-body">
                        <h5 class="use-case-title">${useCase.use_case}</h5>
                        <p class="use-case-description">${useCase.description}</p>
                        <div class="business-value">
                            <strong>💼 Business Value:</strong> ${useCase.business_value}
                        </div>
                        <span class="category-badge">${useCase.category}</span>
                    </div>
                    <div class="card-footer">
                        <button class="btn-steps">
                            <i class="fas fa-cogs"></i> Generate Steps
                        </button>
                        <button class="btn-favorite ${favoriteClass}" title="Add to favorites">
                            <i class="${favoriteIcon}"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // ============================================
    // FAVORITES MANAGEMENT
    // ============================================

    toggleFavorite(useCaseId, button) {
        const index = this.favorites.indexOf(useCaseId);
        
        if (index > -1) {
            this.favorites.splice(index, 1);
            this.showToast('Removed from favorites', 'info');
        } else {
            this.favorites.push(useCaseId);
            this.showToast('Added to favorites', 'success');
        }

        localStorage.setItem('favorites', JSON.stringify(this.favorites));
        button.classList.toggle('active');
        this.updateFavoritesList();
    }

    updateFavoritesList() {
        const favoritesList = document.getElementById('favoritesList');
        
        if (this.favorites.length === 0) {
            favoritesList.innerHTML = '<small class="text-muted">No favorites yet</small>';
            return;
        }

        favoritesList.innerHTML = this.favorites.map(id => {
            const useCase = this.allUseCases.find(uc => uc.id === id);
            if (!useCase) return '';
            
            return `
                <div class="favorite-item" onclick="explorer.filterByFavorite(${id})">
                    <span>${useCase.use_case}</span>
                    <i class="fas fa-times" onclick="event.stopPropagation(); explorer.removeFavorite(${id})"></i>
                </div>
            `;
        }).join('');
    }

    filterByFavorite(useCaseId) {
        const useCase = this.allUseCases.find(uc => uc.id === useCaseId);
        if (useCase) {
            document.getElementById('moduleFilter').value = useCase.module;
            document.getElementById('roleFilter').value = useCase.role;
            document.getElementById('searchInput').value = '';
            this.applyFilters();
        }
    }

    removeFavorite(useCaseId) {
        this.favorites = this.favorites.filter(id => id !== useCaseId);
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
        this.updateFavoritesList();
        this.showToast('Removed from favorites', 'info');
    }

    // ============================================
    // IMPLEMENTATION STEPS GENERATION
    // ============================================

    async showImplementationSteps(useCase) {
        const modal = new bootstrap.Modal(document.getElementById('stepsModal'));
        this.currentModal = {
            title: useCase.use_case,
            module: useCase.module,
            role: useCase.role,
            description: useCase.description
        };

        document.getElementById('stepsModalTitle').textContent = `${useCase.use_case} - Implementation Guide`;
        document.getElementById('stepsContent').classList.add('d-none');
        document.getElementById('loadingSteps').classList.remove('d-none');

        modal.show();

        try {
            const steps = await this.generateImplementationSteps(useCase);
            this.displaySteps(steps);
        } catch (error) {
            console.error('Error generating implementation steps:', error);
            this.displaySteps(this.generateFallbackSteps(useCase));
        }
    }

    async generateImplementationSteps(useCase) {
        try {
            const prompt = this.createImplementationPrompt(useCase);

            const response = await fetch(`${this.ollamaConfig.baseUrl}/api/generate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: this.ollamaConfig.model,
                    prompt: prompt,
                    stream: false
                })
            });

            if (!response.ok) {
                throw new Error(`Ollama API error: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            return this.parseOllamaResponse(data.response, useCase);
        } catch (error) {
            console.error('Error generating steps with Ollama:', error);
            this.showToast('Ollama not connected. Click "AI Settings" to configure and test connection. Using basic implementation guide.', 'warning');
            // Fallback to generic steps if Ollama is not available
            return this.generateFallbackSteps(useCase);
        }
    }

    createImplementationPrompt(useCase) {
        return `You are an expert Salesforce consultant. Generate a detailed implementation guide for the following AI use case:

Use Case: ${useCase.use_case}
Module: ${useCase.module}
Role: ${useCase.role}
Description: ${useCase.description}
Business Value: ${useCase.business_value}
Category: ${useCase.category}

Please provide a structured implementation guide with the following sections:

1. **Overview**: A brief explanation of what this use case accomplishes
2. **Prerequisites**: List of requirements and licenses needed
3. **Implementation Steps**: Numbered step-by-step instructions
4. **Tools & Features**: Specific Salesforce features and tools to use
5. **Expected Outcome**: What results to expect after implementation

Format your response as a JSON object with these exact keys: "overview", "prerequisites", "steps", "tools", "outcome"

Each field should contain appropriate content for implementing this use case in Salesforce. Be specific and actionable.`;
    }

    parseOllamaResponse(response, useCase) {
        try {
            // Try to parse as JSON first
            const parsed = JSON.parse(response);
            return {
                overview: parsed.overview || `Implementation guide for ${useCase.use_case}`,
                prerequisites: Array.isArray(parsed.prerequisites) ? parsed.prerequisites : [parsed.prerequisites || 'Salesforce license and admin access'],
                steps: Array.isArray(parsed.steps) ? parsed.steps : [parsed.steps || 'Configure the feature in Salesforce Setup'],
                tools: Array.isArray(parsed.tools) ? parsed.tools : [parsed.tools || 'Salesforce Setup, Custom Objects'],
                outcome: parsed.outcome || `Successfully implement ${useCase.use_case} with improved business results`
            };
        } catch (e) {
            // If JSON parsing fails, try to extract structured information from text
            console.warn('Failed to parse Ollama response as JSON, using fallback parsing');
            return this.parseTextResponse(response, useCase);
        }
    }

    parseTextResponse(response, useCase) {
        // Simple text parsing as fallback
        const lines = response.split('\n').filter(line => line.trim());

        return {
            overview: lines.find(line => line.toLowerCase().includes('overview')) ||
                     `Implementation guide for ${useCase.use_case}`,
            prerequisites: lines.filter(line => line.toLowerCase().includes('prerequisite') ||
                                               line.toLowerCase().includes('requirement'))
                          .map(line => line.replace(/^\d+\.\s*/, '')) ||
                          ['Salesforce license and admin access'],
            steps: lines.filter(line => /^\d+\./.test(line))
                  .map(line => line.replace(/^\d+\.\s*/, '')) ||
                  ['Configure the feature in Salesforce Setup'],
            tools: lines.filter(line => line.toLowerCase().includes('tool') ||
                                      line.toLowerCase().includes('feature'))
                  .map(line => line.replace(/^\d+\.\s*/, '')) ||
                  ['Salesforce Setup, Custom Objects'],
            outcome: lines.find(line => line.toLowerCase().includes('outcome') ||
                                      line.toLowerCase().includes('result')) ||
                    `Successfully implement ${useCase.use_case} with improved business results`
        };
    }

    generateFallbackSteps(useCase) {
        // Fallback when Ollama is not available
        return {
            overview: `Implementation guide for ${useCase.use_case} in ${useCase.module}`,
            prerequisites: [
                'Salesforce license with appropriate permissions',
                'Admin access to Salesforce Setup',
                'Basic understanding of Salesforce configuration'
            ],
            steps: [
                'Navigate to Salesforce Setup',
                'Search for relevant features in the Quick Find box',
                'Configure the AI feature according to your requirements',
                'Test the implementation with sample data',
                'Train users on the new functionality'
            ],
            tools: [
                'Salesforce Setup',
                'Object Manager',
                'Custom Settings',
                'Reports & Dashboards'
            ],
            outcome: `Successfully implement ${useCase.use_case} with ${useCase.business_value}`
        };
    }

    generateSalesCloudSteps(useCase) {
        if (useCase.use_case === 'Lead Scoring') {
            return {
                overview: 'Einstein Lead Scoring automatically ranks leads based on conversion likelihood using historical data patterns and machine learning.',
                prerequisites: [
                    'Salesforce Sales Cloud license',
                    'Einstein AI license or trial',
                    'Minimum 6 months of closed-won/closed-lost opportunity data',
                    'Standard Lead and Opportunity objects configured'
                ],
                steps: [
                    'Enable Einstein Features: Navigate to Setup → Einstein → Einstein Lead Scoring → Enable',
                    'Verify Data Quality: Ensure at least 50 closed opportunities with quality data',
                    'Select Scoring Fields: Configure which lead fields to use for scoring',
                    'Train the Model: Select historical opportunities (min 6 months) from Opportunity object',
                    'Create Lead Field: Add custom "Einstein_Lead_Score" field to Lead object',
                    'Add to Page Layout: Include scoring field on Lead page layout',
                    'Set Scoring Threshold: Configure which score range = high/medium/low priority',
                    'Create Lead View: Build list view filtered by high-score leads',
                    'Test with Sample Leads: Create test leads and verify scoring accuracy',
                    'Monitor Performance: Check scoring accuracy weekly and refine settings'
                ],
                tools: ['Einstein Lead Scoring', 'Salesforce Flow', 'Custom Fields', 'List Views'],
                outcome: 'Sales teams focus on high-probability leads. Expected 30-40% improvement in conversion rates and 20% reduction in sales cycle.'
            };
        } else if (useCase.use_case === 'Sales Forecasting') {
            return {
                overview: 'Einstein Opportunity Scoring and Forecasting predict sales outcomes using AI.',
                prerequisites: [
                    'Sales Cloud license with Einstein',
                    'Detailed opportunity data (2+ years)',
                    'Custom fields for deal metrics',
                    'Configured sales stages'
                ],
                steps: [
                    'Navigate to Setup → Einstein → Opportunity Scoring',
                    'Configure required fields for prediction model',
                    'Select historical opportunities for training (24+ months)',
                    'Map fields: Deal size, stage, probability, close date',
                    'Create scorecard view for forecast',
                    'Build Flow to update forecast field',
                    'Create Dashboard with predict metrics',
                    'Set up alerts for at-risk deals',
                    'Test forecast accuracy',
                    'Train team on interpreting forecast'
                ],
                tools: ['Einstein Opportunity Scoring', 'Custom Objects', 'Dashboards', 'Flows'],
                outcome: 'Accurate sales forecasts with 15% improvement. Better pipeline management and resource allocation.'
            };
        } else {
            return {
                overview: `Implement ${useCase.use_case} in Sales Cloud.`,
                prerequisites: [
                    'Sales Cloud license',
                    'Einstein AI license',
                    'Configured objects and fields',
                    'Historical data (minimum 6 months)'
                ],
                steps: [
                    'Enable feature in Setup',
                    'Configure data sources',
                    'Train AI model with historical data',
                    'Create custom fields for results',
                    'Add to page layouts',
                    'Build supporting views and flows',
                    'Test with sample records',
                    'Train team members',
                    'Monitor effectiveness',
                    'Iterate and optimize'
                ],
                tools: ['Einstein AI', 'Custom Fields', 'Flows', 'Apex'],
                outcome: 'Sales team productivity increases. Better decision making with AI insights.'
            };
        }
    }

    generateServiceCloudSteps(useCase) {
        if (useCase.use_case === 'Case Classification') {
            return {
                overview: 'Einstein Case Classification automatically categorizes incoming cases using AI and NLP to route to appropriate teams.',
                prerequisites: [
                    'Service Cloud license',
                    'Einstein AI enabled',
                    'Case object with Status and Category fields',
                    'Minimum 100 classified cases for training',
                    'Queue or team routing configured'
                ],
                steps: [
                    'Navigate to Setup → Einstein → Case Classification',
                    'Review case history and ensure quality data (min 100 cases)',
                    'Select field to predict (Category, Subject, or custom)',
                    'Choose training cases with known classifications',
                    'Einstein analyzes patterns from case subject and description',
                    'Confidence threshold set (typically 75-85%)',
                    'Create Apex trigger or Flow to apply predictions',
                    'Add classification field to case layout',
                    'Create validation rule to prevent manual override if needed',
                    'Establish process: High confidence auto-route, low confidence manual review',
                    'Test with sample cases',
                    'Monitor accuracy and retrain quarterly'
                ],
                tools: ['Einstein Case Classification', 'Apex', 'Flows', 'Queues'],
                outcome: 'Reduce manual routing by 50%. Faster case resolution (SLA improvement 20%). Better resource utilization.'
            };
        } else if (useCase.use_case === 'Intelligent Case Recommendations') {
            return {
                overview: 'Provide agents with AI-recommended solutions and next actions while handling cases.',
                prerequisites: [
                    'Service Cloud with Einstein',
                    'Knowledge articles configured',
                    'Case history with resolutions',
                    'Einstein Einstein Service Cloud Console'
                ],
                steps: [
                    'Enable Einstein Recommendations in Service Cloud',
                    'Publish knowledge articles with detailed solutions',
                    'Tag articles with relevant keywords',
                    'Create custom fields to track solution effectiveness',
                    'Configure recommendation settings',
                    'Deploy to agent console',
                    'Create training on using recommendations',
                    'Set up feedback mechanism',
                    'Monitor recommendation acceptance rate',
                    'Continuously improve knowledge base'
                ],
                tools: ['Einstein Service Cloud', 'Knowledge Management', 'Custom Fields', 'Flows'],
                outcome: 'Reduce handle time by 25%. Improve first contact resolution. Higher agent satisfaction.'
            };
        } else {
            return {
                overview: `Implement ${useCase.use_case} in Service Cloud.`,
                prerequisites: [
                    'Service Cloud license',
                    'Einstein capabilities',
                    'Case object configuration',
                    'Service processes defined'
                ],
                steps: [
                    'Assess current service process',
                    'Enable required Einstein feature',
                    'Configure data and fields',
                    'Train AI model',
                    'Create agent tools and interfaces',
                    'Establish quality metrics',
                    'Roll out to pilot team',
                    'Gather feedback',
                    'Optimize configuration',
                    'Full deployment'
                ],
                tools: ['Einstein Service', 'Custom Fields', 'Omni-Channel', 'Flows'],
                outcome: 'Service team efficiency increases. Customer satisfaction improves. Reduced costs.'
            };
        }
    }

    generateMarketingCloudSteps(useCase) {
        if (useCase.use_case === 'Email Personalization') {
            return {
                overview: 'Use Einstein to personalize email content based on customer data, behavior, and preferences.',
                prerequisites: [
                    'Marketing Cloud license',
                    'Einstein Marketing Intelligence',
                    'Subscriber list with attributes',
                    'Email templates created',
                    'Data Cloud connection (optional)'
                ],
                steps: [
                    'Navigate to Marketing Cloud Studio',
                    'Create email template with dynamic content blocks',
                    'Define personalization rules based on:',
                    '  - Demographics (industry, company size)',
                    '  - Behavioral data (opens, clicks, purchases)',
                    '  - Engagement history',
                    'Use AMPscript or Einstein Predict for content customization',
                    'Test personalization with sample segments',
                    'Create journey builder campaign with personalized sends',
                    'Set up A/B testing for content variants',
                    'Configure tracking and attribution',
                    'Monitor performance metrics',
                    'Iterate on personalization rules monthly'
                ],
                tools: ['Marketing Cloud', 'Einstein Predict', 'Journey Builder', 'Data Cloud'],
                outcome: 'Increase email open rates by 25%. Improve click-through rates by 30%. Higher conversion.'
            };
        } else if (useCase.use_case === 'Optimal Send Time') {
            return {
                overview: 'Use Einstein to determine the best time to send emails to each recipient for maximum engagement.',
                prerequisites: [
                    'Marketing Cloud with Einstein',
                    '6+ months of email engagement data',
                    'Subscriber behavioral data',
                    'Time zone information for subscribers'
                ],
                steps: [
                    'Enable Einstein Send Time Optimization in journey builder',
                    'Review email engagement history',
                    'Einstein analyzes open patterns by recipient',
                    'Machine learning considers:',
                    '  - Time zones',
                    '  - Past open times',
                    '  - Device types',
                    '  - Content types',
                    'Configure number of days to check future availability',
                    'Create journey with Send Time Optimization enabled',
                    'Queue emails for Einstein to determine optimal delivery',
                    'Monitor open rate improvements',
                    'Adjust confidence levels as needed'
                ],
                tools: ['Marketing Cloud', 'Einstein', 'Journey Builder', 'Analytics'],
                outcome: 'Increase open rates by 35%. Boost engagement metrics. Higher ROI on email campaigns.'
            };
        } else {
            return {
                overview: `Implement ${useCase.use_case} in Marketing Cloud.`,
                prerequisites: [
                    'Marketing Cloud license',
                    'Einstein capabilities',
                    'Subscriber data configured',
                    'Email templates ready'
                ],
                steps: [
                    'Plan campaign strategy',
                    'Enable Einstein features',
                    'Configure data sources',
                    'Set up journey builder',
                    'Create personalization rules',
                    'Design email templates',
                    'Test with segment',
                    'Monitor metrics',
                    'Optimize based on performance',
                    'Scale to full audience'
                ],
                tools: ['Marketing Cloud', 'Einstein', 'Journey Builder', 'Analytics'],
                outcome: 'Improved campaign effectiveness. Higher engagement. Better customer experience.'
            };
        }
    }

    generateCommerceCloudSteps(useCase) {
        if (useCase.use_case === 'Product Recommendation') {
            return {
                overview: 'Implement AI-powered product recommendations based on browsing and purchase history.',
                prerequisites: [
                    'Commerce Cloud license',
                    'Einstein Product Recommendations',
                    'Product catalog configured',
                    '3+ months of order history',
                    'Customer browsing data available'
                ],
                steps: [
                    'Navigate to Administration → Einstein',
                    'Enable Product Recommendations',
                    'Configure recommendation engine',
                    'Select algorithm:',
                    '  - Collaborative filtering (similar users)',
                    '  - Content-based (similar products)',
                    '  - Hybrid approach',
                    'Create recommendation zones on:',
                    '  - Product detail pages',
                    '  - Shopping cart',
                    '  - Checkout confirmation',
                    '  - Cart abandonment emails',
                    'Configure display format (carousel, grid)',
                    'Set maximum number of products shown',
                    'Test recommendations',
                    'Monitor conversion and AOV metrics',
                    'Adjust algorithm parameters quarterly'
                ],
                tools: ['Commerce Cloud', 'Einstein', 'Product Catalog', 'Custom Code'],
                outcome: 'Increase average order value by 20%. Improve conversion rates by 15%. Better customer discovery.'
            };
        } else if (useCase.use_case === 'Dynamic Pricing') {
            return {
                overview: 'Use AI to adjust product prices in real-time based on demand, inventory, and competition.',
                prerequisites: [
                    'Commerce Cloud',
                    'Pricing engine configured',
                    'Real-time inventory data',
                    'Custom pricing fields',
                    'Historical sales data'
                ],
                steps: [
                    'Create custom price fields for dynamic pricing',
                    'Implement pricing rules based on:',
                    '  - Current inventory levels',
                    '  - Historical demand patterns',
                    '  - Competitor pricing (if available)',
                    '  - Seasonality',
                    '  - Customer segment',
                    'Connect to inventory management system',
                    'Build backend logic for real-time updates',
                    'Create dashboard to monitor pricing changes',
                    'Establish price floor and ceiling guardrails',
                    'Test with pilot product category',
                    'Monitor margin impact',
                    'Scale to full catalog',
                    'Review performance weekly'
                ],
                tools: ['Commerce Cloud', 'Pricing Engine', 'Custom Code', 'Flows'],
                outcome: 'Maximize revenue by 15-20%. Improved margins. Better inventory management.'
            };
        } else {
            return {
                overview: `Implement ${useCase.use_case} in Commerce Cloud.`,
                prerequisites: [
                    'Commerce Cloud license',
                    'Einstein capabilities',
                    'Product catalog configured',
                    'Customer data available'
                ],
                steps: [
                    'Assess requirements',
                    'Enable Einstein feature',
                    'Configure product data',
                    'Set up algorithms',
                    'Create touchpoints',
                    'Implement display logic',
                    'Test thoroughly',
                    'Train team',
                    'Monitor metrics',
                    'Optimize continuously'
                ],
                tools: ['Commerce Cloud', 'Einstein', 'Custom Code', 'Analytics'],
                outcome: 'Increase sales. Better customer experience. Improved conversion.'
            };
        }
    }

    generateDataCloudSteps(useCase) {
        if (useCase.use_case === 'Churn Prediction') {
            return {
                overview: 'Predict which customers are likely to leave using unified customer data and machine learning.',
                prerequisites: [
                    'Data Cloud license',
                    'Customer transaction data',
                    'Engagement metrics',
                    'Support history',
                    'CRM data synced'
                ],
                steps: [
                    'Activate Data Cloud if not already enabled',
                    'Ingest all customer data sources:',
                    '  - CRM (accounts, contacts, opportunities)',
                    '  - Commerce (orders, transactions, product usage)',
                    '  - Service (cases, support interactions)',
                    '  - Marketing (email engagement, campaign response)',
                    '  - Custom data sources',
                    'Create unified customer profile (CDO)',
                    'Identify churn indicators:',
                    '  - Declining engagement',
                    '  - Reduced purchases',
                    '  - Support complaints',
                    '  - Competitor activity',
                    'Set retention targets',
                    'Use Einstein Churn Prediction model',
                    'Create churn risk segments',
                    'Map to retention actions',
                    'Deploy retention campaigns',
                    'Monitor model performance'
                ],
                tools: ['Data Cloud', 'Einstein', 'Calculated Insights', 'Segmentation'],
                outcome: 'Prevent revenue churn (10-15% of revenue). Proactive retention. Improved customer lifetime value.'
            };
        } else {
            return {
                overview: `Implement ${useCase.use_case} in Data Cloud.`,
                prerequisites: [
                    'Data Cloud license',
                    'Multiple data sources',
                    'Customer data unified',
                    'Einstein capabilities'
                ],
                steps: [
                    'Prepare data sources',
                    'Activate Data Cloud',
                    'Ingest data streams',
                    'Create CDO (customer data objects)',
                    'Configure segments',
                    'Enable Einstein',
                    'Create calculated insights',
                    'Build actions',
                    'Test decisioning',
                    'Deploy to channels'
                ],
                tools: ['Data Cloud', 'Einstein', 'Flows', 'Custom Objects'],
                outcome: 'Unified customer view. Better personalization. Data-driven decisions.'
            };
        }
    }

    generateCPQSteps(useCase) {
        if (useCase.use_case === 'Smart Pricing') {
            return {
                overview: 'Use AI to recommend optimal pricing based on deal configuration and historical patterns.',
                prerequisites: [
                    'CPQ license (Configure Price Quote)',
                    'Product catalog configured',
                    'Custom pricing fields',
                    'Historical opportunity data',
                    'Price books'
                ],
                steps: [
                    'Navigate to CPQ Setup',
                    'Create custom field for AI-recommended price',
                    'Build pricing rules matrix:',
                    '  - Volume discounts',
                    '  - Customer type discounts',
                    '  - Product category margins',
                    '  - Deal size factors',
                    'Connect historical deal data to CPQ',
                    'Analyze past deals to find optimal price points',
                    'Create formula in Apex to recommend pricing',
                    'Add validation rule to alert on very low pricing',
                    'Display recommendation on quote',
                    'Allow sales rep override with justification',
                    'Track actual vs. recommended pricing',
                    'Refine pricing model quarterly',
                    'Report on pricing insights to leadership'
                ],
                tools: ['CPQ', 'Apex', 'Custom Fields', 'Flow'],
                outcome: 'Increase deal value by 10-15%. Faster deal closure. Better margin management.'
            };
        } else {
            return {
                overview: `Implement ${useCase.use_case} in CPQ.`,
                prerequisites: [
                    'CPQ license',
                    'Product catalog configured',
                    'Pricing rules defined',
                    'Deal history'
                ],
                steps: [
                    'Configure pricing strategy',
                    'Set up custom fields',
                    'Create pricing rules',
                    'Build recommendation logic',
                    'Integrate with quotes',
                    'Test pricing engine',
                    'Train sales team',
                    'Monitor pricing metrics',
                    'Gather feedback',
                    'Optimize rules'
                ],
                tools: ['CPQ', 'Apex', 'Custom Fields', 'Flows'],
                outcome: 'Optimized pricing. Higher deal values. Better forecasting.'
            };
        }
    }

    generateExperienceCloudSteps(useCase) {
        if (useCase.use_case === 'Self-Service AI Chatbot') {
            return {
                overview: 'Deploy an AI chatbot on Experience Cloud to answer customer questions 24/7.',
                prerequisites: [
                    'Experience Cloud license',
                    'Einstein Bots enabled',
                    'Knowledge articles published',
                    'Connected to backend systems',
                    'Conversation transcripts for training'
                ],
                steps: [
                    'Navigate to Experience Cloud → Communities',
                    'Create new community or use existing',
                    'Go to Community Builder',
                    'Add Einstein Chatbot component',
                    'Publish knowledge articles:',
                    '  - FAQs',
                    '  - Troubleshooting guides',
                    '  - Product information',
                    '  - Account-related articles',
                    'Train bot with conversation examples',
                    'Create routing rules to escalate to agent',
                    'Build backend integrations:',
                    '  - Account lookup',
                    '  - Order status',
                    '  - Support ticket creation',
                    'Set up handoff to live agents',
                    'Test bot conversations',
                    'Deploy to community',
                    'Monitor bot performance',
                    'Iterate based on user feedback'
                ],
                tools: ['Experience Cloud', 'Einstein Bots', 'Flow', 'Knowledge Management'],
                outcome: 'Reduce support tickets by 30%. 24/7 customer support. Cost reduction.'
            };
        } else {
            return {
                overview: `Implement ${useCase.use_case} in Experience Cloud.`,
                prerequisites: [
                    'Experience Cloud site',
                    'Einstein features',
                    'Knowledge base',
                    'Integration capability'
                ],
                steps: [
                    'Set up Experience Cloud site',
                    'Enable Einstein features',
                    'Create or configure content',
                    'Build recommendation engine',
                    'Design user interface',
                    'Test with real users',
                    'Iterate design',
                    'Deploy',
                    'Monitor usage',
                    'Continuous improvement'
                ],
                tools: ['Experience Cloud', 'Einstein', 'Flow', 'Custom Code'],
                outcome: 'Better user engagement. Self-service adoption. Reduced support load.'
            };
        }
    }

    generateFieldServiceSteps(useCase) {
        if (useCase.use_case === 'Route Optimization') {
            return {
                overview: 'Optimize technician routes using AI to reduce travel time and increase productivity.',
                prerequisites: [
                    'Field Service Cloud license',
                    'Service appointments configured',
                    'Technician location data',
                    'Map integration',
                    'Real-time traffic data access'
                ],
                steps: [
                    'Ensure Field Service Cloud configured',
                    'Enable routing engine',
                    'Configure optimization parameters:',
                    '  - Technician skills and certifications',
                    '  - Service window requirements',
                    '  - Travel time constraints',
                    '  - Vehicle capacity',
                    'Connect map service for real-time routing',
                    'Set up geolocation tracking',
                    'Create optimization rules for:',
                    '  - Minimum travel time',
                    '  - Customer time window',
                    '  - Technician availability',
                    'Run batch optimization overnight',
                    'Display optimized route on mobile app',
                    'Track actual vs. planned metrics',
                    'Monitor compliance to routes',
                    'Adjust parameters based on performance'
                ],
                tools: ['Field Service Cloud', 'Maps', 'Mobile App', 'Analytics'],
                outcome: 'Reduce travel time by 20%. Complete more jobs per day. Improve customer satisfaction.'
            };
        } else {
            return {
                overview: `Implement ${useCase.use_case} in Field Service.`,
                prerequisites: [
                    'Field Service Cloud',
                    'Appointments configured',
                    'Mobile app enabled',
                    'Location data'
                ],
                steps: [
                    'Configure field service setup',
                    'Enable location services',
                    'Build optimization logic',
                    'Create scheduling rules',
                    'Set constraints',
                    'Test with pilot team',
                    'Deploy to app',
                    'Train technicians',
                    'Monitor metrics',
                    'Optimize parameters'
                ],
                tools: ['Field Service', 'Maps', 'Mobile', 'Analytics'],
                outcome: 'Improved efficiency. Cost reduction. Better service quality.'
            };
        }
    }

    generateTableauSteps(useCase) {
        if (useCase.use_case === 'Predictive Analytics Dashboard') {
            return {
                overview: 'Create AI-powered dashboards that predict business outcomes and trends.',
                prerequisites: [
                    'Tableau license with Einstein',
                    'CRM Analytics or Tableau Analytics',
                    'Historical data (24+ months)',
                    'Data connections configured',
                    'Tableau Cloud or Server'
                ],
                steps: [
                    'Connect Salesforce data to Tableau',
                    'Create data source with:',
                    '  - Historical KPIs',
                    '  - Operational metrics',
                    '  - Customer attributes',
                    '  - Performance indicators',
                    'Use Einstein Predictions:',
                    '  - Revenue forecast',
                    '  - Churn risk',
                    '  - Lead conversion',
                    'Create calculations for trend analysis',
                    'Build dashboard with:',
                    '  - Current performance gauges',
                    '  - Predicted trends',
                    '  - Anomalies highlighted',
                    '  - Drill-down capability',
                    'Apply filters for role-based views',
                    'Set up data refresh schedule',
                    'Create alerts for anomalies',
                    'Share with teams',
                    'Monitor adoption',
                    'Iterate based on feedback'
                ],
                tools: ['Tableau', 'Einstein Predictions', 'Salesforce Connector', 'Advanced Analytics'],
                outcome: 'Data-driven decision making. Faster insights. Proactive management.'
            };
        } else {
            return {
                overview: `Implement ${useCase.use_case} using Tableau.`,
                prerequisites: [
                    'Tableau license',
                    'Einstein Analytics',
                    'Data connectivity',
                    'Historical data'
                ],
                steps: [
                    'Set up Tableau environment',
                    'Connect data sources',
                    'Create datasets',
                    'Build calculations',
                    'Design dashboard',
                    'Add visualizations',
                    'Apply filters',
                    'Test interactivity',
                    'Share with users',
                    'Monitor usage'
                ],
                tools: ['Tableau', 'Einstein', 'Salesforce Connector', 'Analytics'],
                outcome: 'Better visibility. Faster insights. Data-driven culture.'
            };
        }
    }

    generatePlatformSteps(useCase) {
        if (useCase.use_case === 'Apex Code Generation') {
            return {
                overview: 'Use AI to assist developers in generating and optimizing Apex code.',
                prerequisites: [
                    'Salesforce Platform license',
                    'Developer experience',
                    'Apex knowledge',
                    'IDE or VS Code with Salesforce extension'
                ],
                steps: [
                    'Set up development environment',
                    'Install Salesforce Extension Pack in VS Code',
                    'Enable Einstein Code Generation (if available)',
                    'Use Gen AI to generate Apex:',
                    '  - Describe desired functionality',
                    '  - Provide context',
                    '  - Review generated code',
                    '  - Refine as needed',
                    'Best practices with AI assistance:',
                    '  - Always review generated code',
                    '  - Add error handling',
                    '  - Include test coverage',
                    '  - Optimize queries',
                    'Write comprehensive unit tests',
                    'Use Salesforce CLI for deployment',
                    'Monitor code coverage',
                    'Document custom code',
                    'Maintain custom code'
                ],
                tools: ['VS Code', 'Salesforce CLI', 'Apex', 'Einstein (if available)'],
                outcome: 'Accelerated development. Improved code quality. Better documentation.'
            };
        } else {
            return {
                overview: `Implement ${useCase.use_case} on the Salesforce Platform.`,
                prerequisites: [
                    'Salesforce Platform',
                    'Development tools',
                    'Admin access',
                    'Requirement clarity'
                ],
                steps: [
                    'Gather requirements',
                    'Design solution',
                    'Set up dev environment',
                    'Implement components',
                    'Write tests',
                    'Deploy to staging',
                    'User acceptance testing',
                    'Deploy to production',
                    'Monitor performance',
                    'Support end-users'
                ],
                tools: ['Apex', 'VS Code', 'Salesforce CLI', 'Custom Objects'],
                outcome: 'Custom solution. Improved process. Unique business value.'
            };
        }
    }

    generateGenericSteps(useCase) {
        return {
            overview: `This use case demonstrates AI capabilities in Salesforce for ${useCase.module}.`,
            prerequisites: [
                `${useCase.module} license`,
                'Einstein AI enabled',
                'Required data and fields configured',
                'User training planned'
            ],
            steps: [
                'Navigate to Setup and enable the feature',
                'Configure required data fields and objects',
                'Import or verify historical data',
                'Train the AI model with sample data',
                'Create custom fields for results',
                'Add components to user interfaces',
                'Build supporting processes (Flows)',
                'Test with sample records',
                'Create training documentation',
                'Deploy to production',
                'Monitor performance metrics',
                'Gather user feedback',
                'Iterate and optimize'
            ],
            tools: ['Einstein AI', 'Custom Fields', 'Flows', 'Apex (if needed)'],
            outcome: 'Increased productivity, better decision making, and measurable business impact.'
        };
    }

    displaySteps(stepsData) {
        const stepsContent = document.getElementById('stepsContent');
        
        let html = `
            <div class="steps-section">
                <h5 class="section-title"><i class="fas fa-info-circle"></i> Overview</h5>
                <p class="step-content">${stepsData.overview}</p>
            </div>

            <div class="steps-section">
                <h5 class="section-title"><i class="fas fa-check-square"></i> Prerequisites</h5>
        `;

        stepsData.prerequisites.forEach(prereq => {
            html += `<div class="step-item"><span class="step-content">✓ ${prereq}</span></div>`;
        });

        html += `
            </div>

            <div class="steps-section">
                <h5 class="section-title"><i class="fas fa-cogs"></i> Step-by-Step Setup</h5>
        `;

        stepsData.steps.forEach((step, index) => {
            html += `
                <div class="step-item">
                    <span class="step-number">Step ${index + 1}:</span>
                    <span class="step-content">${step}</span>
                </div>
            `;
        });

        html += `
            </div>

            <div class="steps-section">
                <h5 class="section-title"><i class="fas fa-toolbox"></i> Tools & Technologies</h5>
        `;

        stepsData.tools.forEach(tool => {
            html += `<div class="step-item"><span class="step-content">🔧 ${tool}</span></div>`;
        });

        html += `
            </div>

            <div class="steps-section">
                <h5 class="section-title"><i class="fas fa-chart-line"></i> Expected Outcome</h5>
                <p class="step-content">${stepsData.outcome}</p>
            </div>
        `;

        stepsContent.innerHTML = html;
        document.getElementById('loadingSteps').classList.add('d-none');
        stepsContent.classList.remove('d-none');
    }

    // ============================================
    // EXPORT & COPY
    // ============================================

    copyStepsToClipboard() {
        const stepsContent = document.getElementById('stepsContent');
        const text = stepsContent.innerText;
        
        navigator.clipboard.writeText(text).then(() => {
            this.showToast('Steps copied to clipboard!', 'success');
        });
    }

    exportToPDF() {
        const stepsContent = document.getElementById('stepsContent');
        const title = document.getElementById('stepsModalTitle').textContent;
        
        const element = document.createElement('div');
        element.innerHTML = `
            <h1>${title}</h1>
            <div style="margin-top: 20px;">
                ${stepsContent.innerHTML}
            </div>
        `;

        const options = {
            margin: 10,
            filename: `${title.replace(/\s+/g, '_')}_Implementation.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
        };

        html2pdf().set(options).from(element).save();
        this.showToast('PDF exported successfully!', 'success');
    }

    // ============================================
    // DARK MODE
    // ============================================

    toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
        this.showToast(isDarkMode ? 'Dark mode enabled' : 'Light mode enabled', 'info');
    }

    loadDarkMode() {
        const isDarkMode = JSON.parse(localStorage.getItem('darkMode')) || false;
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
        }
    }

    // ============================================
    // OLLAMA STATUS CHECK
    // ============================================

    async checkOllamaStatus() {
        try {
            const response = await fetch(`${this.ollamaConfig.baseUrl}/api/tags`, {
                method: 'GET',
                signal: AbortSignal.timeout(3000)
            });

            if (response.ok) {
                const data = await response.json();
                const modelAvailable = data.models?.some(m => m.name === this.ollamaConfig.model);
                if (modelAvailable) {
                    console.log('Ollama is running and model is available');
                } else {
                    console.warn(`Ollama is running but model "${this.ollamaConfig.model}" not found`);
                    this.showToast(`Model "${this.ollamaConfig.model}" not found. Check AI Settings.`, 'warning');
                }
            } else {
                console.warn('Ollama API responded but with error status');
                this.showToast('Ollama detected but not responding properly. Check AI Settings.', 'warning');
            }
        } catch (error) {
            console.warn('Ollama not available:', error.message);
            // Don't show toast on startup to avoid annoyance, but log to console
        }
    }

    showOllamaSettings() {
        // Populate current settings
        document.getElementById('ollamaBaseUrl').value = this.ollamaConfig.baseUrl;
        document.getElementById('ollamaModel').value = this.ollamaConfig.model;

        const modal = new bootstrap.Modal(document.getElementById('ollamaSettingsModal'));
        modal.show();
    }

    saveOllamaSettings() {
        const baseUrl = document.getElementById('ollamaBaseUrl').value.trim();
        const model = document.getElementById('ollamaModel').value.trim();

        if (!baseUrl || !model) {
            this.showToast('Please fill in all fields', 'error');
            return;
        }

        // Update configuration
        this.ollamaConfig.baseUrl = baseUrl;
        this.ollamaConfig.model = model;

        // Save to localStorage
        localStorage.setItem('ollamaBaseUrl', baseUrl);
        localStorage.setItem('ollamaModel', model);

        this.showToast('Ollama settings saved!', 'success');

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('ollamaSettingsModal'));
        modal.hide();
    }

    async testOllamaConnection() {
        const baseUrl = document.getElementById('ollamaBaseUrl').value.trim();
        const model = document.getElementById('ollamaModel').value.trim();

        if (!baseUrl) {
            this.showToast('Please enter a base URL', 'error');
            return;
        }

        const testBtn = document.getElementById('testOllamaBtn');
        const originalText = testBtn.innerHTML;
        testBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Testing...';
        testBtn.disabled = true;

        try {
            // Test basic connectivity
            const response = await fetch(`${baseUrl}/api/tags`, {
                method: 'GET',
                signal: AbortSignal.timeout(5000)
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const data = await response.json();

            // Check if the specified model is available
            const modelAvailable = data.models?.some(m => m.name === model);

            if (modelAvailable) {
                this.showToast(`✅ Ollama connected! Model "${model}" is available.`, 'success');
            } else {
                this.showToast(`⚠️ Ollama connected, but model "${model}" not found. Available models: ${data.models?.map(m => m.name).join(', ') || 'none'}`, 'warning');
            }

        } catch (error) {
            console.error('Ollama connection test failed:', error);
            this.showToast(`❌ Cannot connect to Ollama at ${baseUrl}. Make sure Ollama is running.`, 'error');
        } finally {
            testBtn.innerHTML = originalText;
            testBtn.disabled = false;
        }
    }

    // ============================================
    // NOTIFICATIONS
    // ============================================

    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toastContainer');
        const toastId = `toast-${Date.now()}`;
        
        const toastHTML = `
            <div id="${toastId}" class="toast" role="alert">
                <div class="toast-body">
                    <i class="fas fa-${type === 'success' ? 'check-circle text-success' : type === 'danger' ? 'exclamation-circle text-danger' : 'info-circle text-info'}"></i>
                    ${message}
                </div>
            </div>
        `;

        toastContainer.innerHTML += toastHTML;

        const toastElement = document.getElementById(toastId);
        const toast = new bootstrap.Toast(toastElement);
        toast.show();

        setTimeout(() => {
            toastElement.remove();
        }, 3000);
    }
}

// ============================================
// INITIALIZATION
// ============================================

const explorer = new UseCaseExplorer();
