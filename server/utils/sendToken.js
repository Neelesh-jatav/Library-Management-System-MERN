// export const sendToken = (user, statusCode, message, res) => {
//     const token = user.generateToken();
//     res
//         .status(statusCode)
//         .cookie("token", token, {
//             expires: new Date(
//                 Date.now() + process.env.COOKIE_EXPIRES * 24 * 60 * 60 * 1000
//             ),
//             httpOnly: true,
//         })
//         .json({
//             success: true,
//             user,
//             message,
//             token,
//         });
// };     

export const sendToken = (user, statusCode, message, res) => {
    const token = user.generateToken(); // Ensure this method exists in your User model

    // Set cookie options
    const options = {
        httpOnly: true,
        expires: new Date(Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000), // COOKIE_EXPIRE in days
    };

    res.status(statusCode).cookie("token", token, options).json({
        success: true,
        message,
        user,
        token,
    });
}; 