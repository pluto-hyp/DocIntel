from fastapi import APIRouter, Depends, status

from app.services.supabase_client import delete_auth_user
from app.dependencies.auth import get_current_user_id

router = APIRouter(prefix="", tags=["account"])


@router.delete("/account", status_code=status.HTTP_204_NO_CONTENT)
async def delete_account(user_id: str = Depends(get_current_user_id)):
    delete_auth_user(user_id)
