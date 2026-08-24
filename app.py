import streamlit as st
from google import genai

st.set_page_config(
    page_title="Shivani AI Career Assistant",
    page_icon="🤖"
)

st.title("🤖 Shivani AI Career Assistant")
st.write("Ask me about Shivani's skills, projects, experience and career.")

client = genai.Client(api_key=st.secrets["GEMINI_API_KEY"])

system_info = """
You are Shivani Lokhande's AI Career Assistant.

Shivani is a Data Analytics and Data Science professional with AI experience.

Her skills include:
Python, SQL, Excel, Power BI, Pandas, NumPy, Machine Learning,
Streamlit, React, Git and GitHub.

Her projects include:
- OLA Ride Analytics
- D-Mart Sales Dashboard
- Myntra E-Commerce Dashboard
- Cab Booking System

She has worked on machine learning, data analytics, Excel dashboards,
AI fluency projects, AI agents and personal portfolio development.

Answer questions about Shivani clearly and professionally.
Do not invent information that is not provided.
"""

question = st.text_input("Ask a question about Shivani:")

if question:
    prompt = f"""
{system_info}

User question:
{question}
"""

    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=prompt
    )

    st.write(response.text)