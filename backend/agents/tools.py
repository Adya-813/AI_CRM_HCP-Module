
import re


def log_interaction_tool(text):

 interaction = {
  "hcp_name":"",
  "date":"today",
  "sentiment":"",
  "materials_shared":[]
 }

 match = re.search(r"\bDr\.?\s+[A-Z][a-zA-Z]*", text)
 if match:
  interaction["hcp_name"] = match.group(0)

 if "positive" in text.lower():
  interaction["sentiment"]="Positive"

 if "negative" in text.lower():
  interaction["sentiment"]="Negative"

 return interaction


def edit_interaction_tool(field,value):

 return {field:value}


def materials_tool(text):

 materials=[]

 if "brochure" in text.lower():
  materials.append("Brochure")

 if "sample" in text.lower():
  materials.append("Sample")

 return materials


def followup_tool(text):

 if "follow" in text.lower():
  return "Follow up in 2 weeks"

 return None


def memory_tool(hcp):

 return {
  "last_interaction":"3 months ago"
 }
