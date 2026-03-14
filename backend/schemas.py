
from pydantic import BaseModel

class InteractionSchema(BaseModel):
 hcp_name:str
 date:str
 sentiment:str
 materials_shared:list
