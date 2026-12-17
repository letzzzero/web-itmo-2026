import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Register from "./components/Middle/Main/Register/Register";
import User from "./components/Middle/Main/User/User";
import PostPage from "./components/Middle/Main/PostPage/PostPage";

function App({users : usersData, postsData}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [posts, setPosts] = useState(postsData)
    const [users, setUsers] = useState(usersData)
    const [currentPost, setCurrentPost] = useState(null)

    const openPost = useCallback((postId) => {
        setPage('post')
        setCurrentPost(postId)
    }, [])

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(0, ...posts.map((post) => post.id)) + 1
            return [...posts, {...post, id: maxId, comments: []}]
        })
    }, [])

    const createComment = useCallback((postId, comment) => {
        setPosts((posts) => {
            return posts.map((post) => {
                if(post.id !== postId) {
                    return post
                }
                const maxId = Math.max(0, ...post.comments.map((comment) => comment.id)) + 1

                return {...post, comments: [...post.comments, {...comment, id: maxId}]}

            })
        })
    }, [])

    const createUser = useCallback((user) => {
        setUsers((users) => {
            const maxId = Math.max(0, ...users.map((user) => user.id)) + 1
            return [...users, {...user, id: maxId}]
        })
    }, [])


    const getPage = useCallback((page) => {
        switch (page) {
            case 'index':
                return (<Index posts={posts} openPost={openPost}/>)
            case 'users':
                return (<User users={users}/>)
            case 'post':
                return (<PostPage key={currentPost} post={posts.find(post => post.id === currentPost)}
                                  users={users} createComment={createComment}
                                  user={user}
                />)
            case 'enter':
                return (<Enter users={users} setUser={setUser} setPage={setPage}/>)
            case 'register':
                return (<Register users={users} createUser={createUser} setPage={setPage}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            default:
                return null
        }
    }, [users, posts, currentPost, user, createComment, createPost, createUser, openPost])

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                page={getPage(page)}
                openPost={openPost}
            />
            <Footer
                usersCount={users.length}
                postsCount={posts.length}
            />
        </div>
    );
}

export default App;
