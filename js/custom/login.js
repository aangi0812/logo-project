const $myForm = $("#loginForm");
const $user_email = $("#user_email");
const $user_password = $("#user_password");

$(document).ready(function () {

    $myForm.on("submit", function (e) {

        if (!$myForm.valid()) {
            return false
        }

        e.preventDefault();

        const formData = {
            user_email: $user_email.val(),
            user_password: $user_password.val(),
        };
        $.ajax({
            type: "POST",
            url: "https://nailbiter.tusker.ai/login",
            data: JSON.stringify(formData),
            contentType: 'application/json; charset=utf-8',
            success: function (response) {
                if (response) {
                    if (response.status_code === 200) {
                        Cookies.set('x-api-key', response.x_api_key, {expires: 7});
                        showSuccessToast(response.message);
                        window.location.href = "modelTable.html"
                    } else {
                        errorToast(response.message);
                        // $myForm[0].reset();
                    }
                }
            },
            error: function (error) {
                errorToast("Email and password incorrect");
            },
        });

    });


});
