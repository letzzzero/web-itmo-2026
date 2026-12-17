import React from 'react';

const Post = ({post, openPost}) => {

    return (
        <article>
            <div className="title">
                {openPost ?
                    <a href="/" onClick={(event) => {
                        event.preventDefault()
                        openPost(post.id)
                    }}>{post.title}</a>
                    : post.title
                }
            </div>
            <div className="body">{post.text}</div>
            <div className="footer">
                <div className="right">Comments: {post.comments.length}</div>
            </div>
        </article>
    );
};

export default Post;