import React, {useCallback, useRef, useState} from 'react';

const Register = ({users, createUser, setPage}) => {

    const loginInputRef = useRef(null)
    const nameInputRef = useRef(null)
    const [error, setError] = useState(null)


    const onRegister = useCallback(() => {
        const login = loginInputRef.current.value
        const name = nameInputRef.current.value.trim()

        if (!/^[a-z]{3,16}$/.test(login)) {
            setError('Invalid login')
            return
        }
        if (name.length < 1 || name.length > 32) {
            setError('Invalid name')
            return
        }
        const loggedIn = users.some((user) => user.login === login)
        if (loggedIn){
            setError("The login is already taken.")
        } else {
            createUser({
                login: login,
                name: name
            })
            setPage('enter')
        }
    }, [users, createUser, setPage])

    return (
        <div className="enter form-box">
            <div className="header">Register</div>
            <div className="body">
                <form method="" action="" onSubmit={event => {
                    event.preventDefault()
                    onRegister()
                }}>
                    <input type="hidden" name="action" value="register"/>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="login">Login</label>
                        </div>
                        <div className="value">
                            <input
                                id="login"
                                autoFocus
                                name="login"
                                ref={loginInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="name">Name</label>
                        </div>
                        <div className="value">
                            <input
                                id="name"
                                name="name"
                                type="text"
                                ref={nameInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    {error
                        ? <div className={'error'}>{error}</div>
                        : null
                    }
                    <div className="button-field">
                        <input type="submit" value="Register"/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;