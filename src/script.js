// 1. createUser
function createUser(firstName, lastName) {
    return {
        firstName: firstName,
        lastName: lastName
    };
}

// 2. getFullName
function getFullName(user) {
    if (!user || typeof user.firstName !== 'string' || typeof user.lastName !== 'string') {
        return '';
    }
    return user.firstName + ' ' + user.lastName;
}

// 3. extendObject
function extendObject(obj, isValid) {
    return { ...obj, isValid: isValid };
}

// 4. sumPrices
function sumPrices(prices) {
    let sum = 0;
    for (let key in prices) {
        let value = prices[key];
        if (typeof value === 'number' && Number.isFinite(value)) {
            sum += value;
        }
    }
    return sum;
}

// 5. createUserWithFullName
function createUserWithFullName(firstName, lastName) {
    return {
        firstName: firstName,
        lastName: lastName,
        setFirstName: function(newFirstName) {
            this.firstName = newFirstName;
        },
        setLastName: function(newLastName) {
            this.lastName = newLastName;
        },
        getFullName: function() {
            return this.firstName + ' ' + this.lastName;
        }
    };
}
