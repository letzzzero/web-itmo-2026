import React from 'react';

const Footer = ({usersCount, postsCount}) => {
    return (
        <footer>
            <a href="/" onClick={event => event.preventDefault()}>Codehorses</a> 2099 by Mike Mirzayanov
            <div>Users: {usersCount}    Posts: {postsCount}</div>
        </footer>
    );
};

export default Footer;