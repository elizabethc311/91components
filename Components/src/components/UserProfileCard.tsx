import React from 'react';
import { UserProfileCardProps } from '../types';

function UserProfileCard({ user, showEmail = true, showRole = true, onEdit }: UserProfileCardProps) {
return (
<div
style={{
border: '1px solid gray',
borderRadius: '8px',
padding: '15px',
textAlign: 'center',
marginBottom: '10px',
}}
>
{user.avatarUrl && (
<img
src={user.avatarUrl}
alt={user.name}
style={{
width: '80px',
height: '80px',
borderRadius: '50%',
objectFit: 'cover',
marginBottom: '10px',
}}
/>
)}
<h3>{user.name}</h3>
{showEmail && <p>{user.email}</p>}
{showRole && <p style={{ color: 'gray' }}>{user.role}</p>}

{onEdit && (
<button
onClick={() => onEdit(user.id)}
style={{
backgroundColor: '#4a90e2',
color: 'white',
border: 'none',
padding: '5px 10px',
borderRadius: '4px',
marginTop: '8px',
cursor: 'pointer',
}}
>
Edit
</button>
)}
</div>
);
}

export default UserProfileCard;