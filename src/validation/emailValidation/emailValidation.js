const emailValidation = (email) => {
    const value = email.trim().toLowerCase();

    // Username regex
    const usernameRegex = /^[a-zA-Z][a-zA-Z0-9._+-]*$/;

    // Allowed email providers
    const domainRegex = /^(gmail|hotmail|outlook|icloud|yahoo)$/i;

    const parts = value.split('@');
    const [username, domain] = parts;

    // If the value is empty
    if (!value)
        return {
            success: false,
            error: 'Please enter your email address!'
        };

    // If @ is missing
    if (!value.includes('@'))
        return {
            success: false,
            error: '@ is missing!'
        };

    // If multiple @ symbols exist
    if (parts.length !== 2)
        return {
            success: false,
            error: 'Email must contain exactly one @ symbol!'
        };

    // Username checker
    if (!username)
        return {
            success: false,
            error: 'Username is required before @!'
        };

    // Username pattern
    if (!usernameRegex.test(username))
        return {
            success: false,
            error: 'Username must start with a letter and contain only letters, numbers, dots, underscores, plus signs and hyphens.'
        };

    // Username length
    if (username.length < 3)
        return {
            success: false,
            error: 'Username must contain at least 3 characters!'
        };

    // If email doesn't have a domain
    if (!domain)
        return {
            success: false,
            error: 'Email must have a domain address!'
        };

    // Split domain into provider and extension
    const domainParts = domain.split('.');
    const [provider, extension, ...extra] = domainParts;

    // Provider validation
    if (!domainRegex.test(provider))
        return {
            success: false,
            error: 'Only Gmail, Hotmail, Outlook, iCloud and Yahoo are allowed!'
        };

    // Check whether the dot and extension exist
    if (!extension)
        return {
            success: false,
            error: 'A dot (.) and domain extension are required after the provider!'
        };

    // Extension validation
    if (extension !== 'com')
        return {
            success: false,
            error: 'Only (.com) domain extensions are allowed!'
        };

    // Check for anything after .com
    if (extra.length > 0)
        return {
            success: false,
            error: 'Nothing is allowed after .com!'
        };

    return {
        success: true,
        error: ''
    };
};

export default  emailValidation ;