const username=document.getElementById('username').value;
const email=document.getElementById('email').value;
const subject=document.getElementById('subject').value;
const message=document.getElementById('message').value;
const submitBtn=document.getElementById('submitBtn');

form.addEventListener('submit', e => {
    e.preventDefault();
    console.log(username, email, subject, message);
}); 

const setErrorFor = (input, message) => {
    const formControl = input.parentElement;
    const errorText = formControl.querySelector('.error-text');
    errorText.innerText = message;
};
const setSuccessFor = (input) => {
    const formControl = input.parentElement;
    const errorText = formControl.querySelector('.error-text');
    errorText.innerText = '';
};
const isEmail = (email) => {
    return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email);
}
const validateInputs = () => {
    const usernameValue = username.value.trim(); 
    const emailValue = email.value.trim();
    const subjectValue = subject.value.trim();
    const messageValue = message.value.trim();

    if(usernameValue === '') {
        setErrorFor(username, 'Username cannot be blank');
    } else {
        setSuccessFor(username); 
}
    if(emailValue === '') {
        setErrorFor(email, 'Email cannot be blank');
    } else if (!isEmail(emailValue)) {
        setErrorFor(email, 'Not a valid email');
    }
    if (subjectValue === '') {
        setErrorFor(subject, 'Subject cannot be blank');
    } else {
        setSuccessFor(subject);
    }
    if (messageValue === '') {
        setErrorFor(message, 'Message cannot be blank');
    } else {
        setSuccessFor(message);
    }
}
submitBtn.addEventListener('click', e => {
    e.preventDefault();
    validateInputs();
});
