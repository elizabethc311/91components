import React from 'react';

import { AlertBoxProps } from '../types';

function AlertBox({ type, message, onClose, children }: AlertBoxProps) {
const getColor = () => {
if (type === 'success') return 'green';
if (type === 'error') return 'red';
if (type === 'warning') return 'orange';
return 'blue';
};

return (
<div
style={{
border: `2px solid ${getColor()}`,
padding: '10px',
borderRadius: '5px',
marginBottom: '10px',
}}
>
<p style={{ color: getColor() }}>{message}</p>
{children && <div>{children}</div>}
{onClose && (
<button
onClick={onClose}
style={{ marginTop: '5px', cursor: 'pointer' }}
>
Close
</button>
)}
</div>
);
}

export default AlertBox;