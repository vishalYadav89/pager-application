import axios from 'axios';
import React, { useEffect, useState } from 'react'

const MessageList = ({ refreshKey }) => {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const loadMessages = async () => {
            try {
                const response = await axios.get('https://vy-pager-default-rtdb.asia-southeast1.firebasedatabase.app/message.json');
                const data = response.data || {};
                const messageList = Object.values(data).reverse().slice(0, 5);
                setMessages(messageList);
            } catch (error) {
                console.error('Failed to load messages:', error);
            }
        };

        loadMessages();
    }, [refreshKey]);

  return (
    <div className='message-container'>
        {messages.length > 0 ? (
            messages.map((message, index) => {
                return (
                    <div key={message.id ?? index} className='message-card'>
                        <div className="user-name">{message.name}</div>
                        <div className="user-message">{message.message}</div>
                    </div>
                )
            })
        ) : (
            <div className='message-card'>No messages yet.</div>
        )}
    </div>
  )
}

export default MessageList