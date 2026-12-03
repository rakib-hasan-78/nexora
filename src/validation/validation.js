
const emailValidation = (email) => {
    const value = email.trim().toLowerCase();

    // username regex
    const usernameRegex = /^[a-zA-Z][a-zA-Z0-9._+-]*$/;
    // domain name regex
    const domainRegex = /^(gmail|hotmail|outlook|icloud|yahoo)$/i;
    const afterDomainRegex = /^(gmail|hotmail|outlook|icloud|yahoo)\.com$/i;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const parts = value.split('@');
    const [username, domain] = parts;

    // expected domains

    const domains = [
        'gmail', 'yahoo', 'icloud', 'hotmail', 'outlook'
    ]

    // if the value is empty
    if (!value)
        return {
            success: false,
            error: 'Please enter your email address!'
        };

    // if @ is missing
    if (!value.includes('@'))
        return {
            success: false,
            error: '@ is missing!'
        };

    // if multiple @ symbols exist
    if (parts.length !== 2)
        return {
            success: false,
            error: 'Email must contain exactly one @ symbol!'
        };

    // username checker
    if (!username)
        return {
            success: false,
            error: 'Username is required before @!'
        };

    // username pattern
    if (!usernameRegex.test(username))
        return {
            success: false,
            error: 'Username must start with a letter and contain only letters, numbers, dots, underscores, plus signs and hyphens.'
        };

    // username length
    if (username.length < 3)
        return {
            success: false,
            error: 'Username must contain at least 3 characters!'
        };

    // domain validation comes here

    // if email doesn't have a domain
    if (!domain)
        return {
            success: false,
            error: 'Email must have a domain address!'
        };

    if(!domainRegex.test(domains))

        return{
            success:false,
            error:'Only Gmail, Hotmail, Outlook, iCloud and Yahoo are allowed!'
        }

    if(!afterDomainRegex.test(domain))
        return {
            success:false,
            error:'only (.com) domain is allowed!'
        }

    if(value.endsWith('.')) return{ success:false, error:`. can't be at the last of email`}

    if(!emailRegex.test(value))
        return{
            success:false,
            error:'invalid email'
        }

    return {
        success: true,
        error: ''
    };
};

export { emailValidation };
