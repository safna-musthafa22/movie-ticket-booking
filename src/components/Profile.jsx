import React from 'react';


export default function Profile({ user }){
if(!user) return (
<div className="center muted">You are not logged in</div>
)
return (
<div className="profile-page">
<h2>{user.name}</h2>
<p>{user.email}</p>
</div>
)
}