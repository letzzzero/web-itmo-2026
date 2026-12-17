import React, {useState} from 'react';
import Post from "../Post/Post"
import Comment from "../Comment/Comment"

const PostPage = ({post, users, user, createComment}) => {
    const [error, setError] = useState(null)
    const [text, setText] = useState("")

    const handleSubmit = (event) => {
        event.preventDefault()
        if (text.trim().length === 0) {
            setError('Text can not be empty')
            return
        }
        createComment(
            post.id, {text: text, userId: user.id}
        )
        setText("")
        setError(null)
    }

    return (
        <div>
            <Post post={post}/>
            <h4>Comments</h4>
            {post.comments.map((comment) => {
                const author = users.find(user => user.id === comment.userId)
                return <Comment key={comment.id} comment={comment} author={author}/>
            })}

            {user ?
                <div className="form">
                    <div className="header">Write Comment</div>
                    <div className="body">
                        <form method="post" action="" onSubmit={handleSubmit}>
                            <div className="field">
                                <div className="name">
                                    <label htmlFor="text">Text</label>
                                </div>
                                <div className="value">
                            <textarea
                                id="text"
                                name="text"
                                value={text}
                                onChange={event => {
                                    setError(null)
                                    setText(event.target.value)}}
                            />
                                </div>
                            </div>
                            <div className="button-field">
                                <input type="submit" value="Write"/>
                            </div>
                            {error
                                ? <div className={'error'}>{error}</div>
                                : null
                            }
                        </form>
                    </div>
                </div>
                : null
            }
        </div>
    );
};

export default PostPage;