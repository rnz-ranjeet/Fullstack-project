from typing import Any
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class BaseDB(Base):
    __abstract__ = True
    id = Column(Integer, primary_key=True, index=True)

