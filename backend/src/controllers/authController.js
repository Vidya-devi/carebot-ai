const registerUser = async (req, res) => {
    // Login-free mode: no registration needed
    res.json({ message: 'Registration disabled. App is login-free.' });
};

const authUser = async (req, res) => {
    // Login-free mode: no login needed
    res.json({ message: 'Login disabled. App is login-free.' });
};

module.exports = { registerUser, authUser };
