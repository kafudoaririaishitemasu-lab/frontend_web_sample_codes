const url = "http://localhost:8080/api/v1/user/list/of/users";

async function apiCall() {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("There was an error with the API call:", error);
    }
    
}

const allUserData = apiCall();
