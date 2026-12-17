import React from 'react';

const Comment = ({comment, author}) => {

    return (
        <article>
            <div className="information">Author: {author?.name}</div>
            <div className="body">{comment.text}</div>
        </article>
    )
}

export default Comment;