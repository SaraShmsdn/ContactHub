var contactName = document.getElementById("contactName");
var contactPhone = document.getElementById("contactPhone");
var contactEmail = document.getElementById("contactEmail");
var contactAddress = document.getElementById("contactAddress");
var contactGroup = document.getElementById("contactGroup");
var contactNotes = document.getElementById("contactNotes");
var contactFavorite = document.getElementById("contactFavorite");
var contactEmergency = document.getElementById("contactEmergency");
var favoriteBadge = document.getElementById("favorite-badge");
var emergencyBadge = document.getElementById("emergency-badge");
var contactsRow = document.getElementById("contactsRow");
var contactSearch = document.getElementById("contactSearch");
var favoritesContent = document.getElementById("favorites-content");
var emergencyContent = document.getElementById("emergency-content");
var contactsHeaderDetails = document.getElementById("contacts-header-details");
var totalNbr = document.getElementById("total");
var favoritesNbr = document.getElementById("favorites");
var emergencyNbr = document.getElementById("emergency");

var addContactBtn = document.getElementById("addContactBtn");

var contactList = [];

if (localStorage.getItem('contactsStorage')) {
    contactList = JSON.parse(localStorage.getItem('contactsStorage'));
}
displayContact();
displayFavorites();
displayEmergency();

//Add Contact
function addContact() {

    if (contactName.value === "" || contactPhone.value === "") {
        Swal.fire({
            icon: "error",
            title: "Missing Information",
            text: "Please enter both name and phone number.",
            confirmButtonColor: "#655CCA"
        });
        return;
    }
    if (Validation(contactName) == true && Validation(contactPhone) == true && (contactEmail.value === "" || Validation(contactEmail) == true)) {
        if (globalIndex === -1) {
            var contactObj = {
                name: contactName.value,
                phone: contactPhone.value,
                email: contactEmail.value,
                address: contactAddress.value,
                group: contactGroup.value,
                notes: contactNotes.value,
                favorite: contactFavorite.checked,
                emergency: contactEmergency.checked
            }

            contactList.push(contactObj);
        } else {
            updateContact();
        }


        localStorage.setItem('contactsStorage', JSON.stringify(contactList));

        displayContact();
        displayFavorites();
        displayEmergency();

        Swal.fire({
            title: "Added",
            text: 'The contact was saved successfully.',
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });

        clearForm();
        //contactName.nextElementSibling.classList.replace('d-block', 'd-none');
        globalIndex = -1;
    }

}

//Clear Form
function clearForm() {
    contactName.value = '';
    contactPhone.value = '';
    contactEmail.value = '';
    contactAddress.value = '';
    contactGroup.value = '';
    contactNotes.value = '';
    contactFavorite.checked = false;
    contactEmergency.checked = false;
}

//Display Contact
function displayContact() {
    var box = '';
    var nbr = ''
    for (var i = 0; i < contactList.length; i++) {
        box += `
        <div class="col-6 mb-3">
                                <div class="contact-card bg-white d-flex flex-column h-100">
                                    <div class="card-body">
                                        <div class="card-header d-flex align-items-start">
                                            <div class="card-icon">
                                                <div
                                                    class="name-letter text-white d-flex justify-content-center align-items-center fw-semibold text-capitalize">
                                                    ${contactList[i].name.charAt(0)}</div>
                                                <div
                                                    class="favorite-badge position-absolute rounded-circle d-flex justify-content-center align-items-center ${contactList[i].favorite ? '' : 'd-none'}">
                                                    <i class="fa-solid fa-star" style="color: #ffffff;"></i>
                                                </div>
                                                <div
                                                    class="emergency-badge position-absolute rounded-circle d-flex justify-content-center align-items-center ${contactList[i].emergency ? '' : 'd-none'}">
                                                    <i class="fa-solid fa-heart-pulse" style="color: #ffffff;"></i>
                                                </div>
                                            </div>
                                            <div class="pt-1">
                                                <h3 class="contact-name fw-semibold">${contactList[i].name}</h3>
                                                <div class="contact-number d-flex align-items-center gap-2 mt-1">
                                                    <div
                                                        class="number-icon d-flex align-items-center justify-content-center">
                                                        <i class="fa-solid fa-phone"></i>
                                                    </div>
                                                    <span class="number">${contactList[i].phone}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="contact-details mt-3">
                                            <div class="contact-email d-flex align-items-center gap-2 mt-1">
                                                <div
                                                    class="email-icon d-flex align-items-center justify-content-center">
                                                    <i class="fa-solid fa-envelope"></i>
                                                </div>
                                                <span class="email">${contactList[i].email}</span>
                                            </div>
                                            <div class="contact-address d-flex align-items-center gap-2 mt-2">
                                                <div
                                                    class="address-icon d-flex align-items-center justify-content-center">
                                                    <i class="fa-solid fa-location-dot"></i>
                                                </div>
                                                <span class="address">${contactList[i].address}</span>
                                            </div>
                                            <div class="tags d-flex flex-wrap gap-2 mt-3 mb-3">
                                                 ${contactList[i].group ? 
                                                    `<span class="group-tag">${contactList[i].group}</span>` : ''  }
                                                 ${contactList[i].emergency ? 
                                                    `<span class="emergency-tag gap-1 px-2 py-1">
                                                    <i class="fa-solid fa-heart-pulse"></i>Emergency</span>` : ''}
                                            </div>
                                        </div>
                                        <div class="card-footer d-flex align-items-center justify-content-between">
                                            <div class="left-side d-flex align-items-center gap-2">
                                                <a class="call d-flex align-items-center justify-content-center" href="tel:">
                                                    <i class="fa-solid fa-phone"></i>
                                                </a>
                                                <a class="mail d-flex align-items-center justify-content-center" href="mailto:${contactList[i].email}">
                                                    <i class="fa-solid fa-envelope"></i>
                                                </a>
                                            </div>
                                            <div class="right-side d-flex align-items-center gap-2">
                                                <button
                                                    class="fav-btn d-flex align-items-center justify-content-center ${contactList[i].favorite ? 'active' : ''}" onclick="toggleFavorite(${i})">
                                                    <i class="fa-solid fa-star"></i>
                                                </button>
                                                <button
                                                    class="emergency-btn d-flex align-items-center justify-content-center ${contactList[i].emergency ? 'active' : ''}" onclick="toggleEmergency(${i})">
                                                    <i class="fa-solid fa-heart-pulse"></i>
                                                </button>
                                                <button
                                                    class="edit-btn d-flex align-items-center justify-content-center" onclick="editContact(${i})">
                                                    <i class="fa-solid fa-pen"></i>
                                                </button>
                                                <button
                                                    class="delete-btn d-flex align-items-center justify-content-center" onclick="deleteContact(${i})">
                                                    <i class="fa-solid fa-trash"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
            `
    }

    nbr += `
        <p class="contacts-subtitle">Manage and organize your ${contactList.length} contacts</p>
        `

    contactsRow.innerHTML = box;
    contactsHeaderDetails.innerHTML = nbr;
    Totals();

}

//Display Favorites Contacts
function displayFavorites() {
    var box = '';
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].favorite === true) {
            box += `
        <div class="favorite-item d-flex align-items-center gap-3 p-2">
                                <div
                                    class="favorite-letter text-white d-flex justify-content-center align-items-center fw-semibold">
                                    S</div>
                                <div class="favorite-details">
                                    <h4 class="favorite-name">${contactList[i].name}</h4>
                                    <p class="favorite-nbr">${contactList[i].phone}</p>
                                </div>
                                <a class="favorite-call d-flex align-items-center justify-content-center" href="tel:${contactList[i].phone}">
                                    <i class="fa-solid fa-phone"></i>
                                </a>
                            </div>
        `
        }
    }
    favoritesContent.innerHTML = box;
}

//Display Emergency Contacts 
function displayEmergency() {
    var box = '';
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].emergency === true) {
            box += `
        <div class="emergency-item d-flex align-items-center gap-3 p-2">
                                <div
                                    class="emergency-letter text-white d-flex justify-content-center align-items-center fw-semibold">
                                    S</div>
                                <div class="emergency-details">
                                    <h4 class="emergency-name">${contactList[i].name}</h4>
                                    <p class="emergency-nbr">${contactList[i].phone}</p>
                                </div>
                                <a class="emergency-call d-flex align-items-center justify-content-center" href="tel:${contactList[i].phone}">
                                    <i class="fa-solid fa-phone"></i>
                                </a>
                            </div>
        `
        }
    }
    emergencyContent.innerHTML = box;
}

//Delete Contact
function deleteContact(index) {
    Swal.fire({
        title: "Delete Contact?",
        text: "Are you sure you want to delete  " + contactList[index].name + "? This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#6C7280",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            contactList.splice(index, 1);
            localStorage.setItem('contactsStorage', JSON.stringify(contactList));

            displayContact();
            displayFavorites();
            displayEmergency();

            Swal.fire({
                title: "Deleted!",
                text: "Contact has been deleted successfully.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}

var globalIndex = -1;

//Edit Contact
function editContact(index) {
    globalIndex = index;
    contactName.value = contactList[index].name;
    contactPhone.value = contactList[index].phone;
    contactEmail.value = contactList[index].email;
    contactAddress.value = contactList[index].address;
    contactGroup.value = contactList[index].group;
    contactNotes.value = contactList[index].notes;
    contactFavorite.checked = contactList[index].favorite;
    contactEmergency.checked = contactList[index].emergency;
    addContactBtn.click();
}

//Update Edit Contact
function updateContact() {
    contactList[globalIndex].name = contactName.value;
    contactList[globalIndex].phone = contactPhone.value;
    contactList[globalIndex].email = contactEmail.value;
    contactList[globalIndex].address = contactAddress.value;
    contactList[globalIndex].group = contactGroup.value;
    contactList[globalIndex].notes = contactNotes.value;
    contactList[globalIndex].favorite = contactFavorite.checked;
    contactList[globalIndex].emergency = contactEmergency.checked;
}

function searchContact() {
    var searchedContacts = [];
    var searchKey = contactSearch.value.toLowerCase();
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].name.toLowerCase().includes(searchKey) || contactList[i].phone.includes(searchKey) || contactList[i].email.toLowerCase().includes(searchKey)) {
            searchedContacts.push(contactList[i]);

        }
    }

    var box = '';
    for (var i = 0; i < searchedContacts.length; i++) {
        box += `
         <div class="col-6 mb-3">
                                <div class="contact-card bg-white d-flex flex-column h-100">
                                    <div class="card-body">
                                        <div class="card-header d-flex align-items-start">
                                            <div class="card-icon">
                                                <div
                                                    class="name-letter text-white d-flex justify-content-center align-items-center fw-semibold text-capitalize">
                                                    ${searchedContacts[i].name.charAt(0)}</div>
                                                <div
                                                    class="favorite-badge position-absolute rounded-circle d-flex justify-content-center align-items-center ${searchedContacts[i].favorite ? '' : 'd-none'}">
                                                    <i class="fa-solid fa-star" style="color: #ffffff;"></i>
                                                </div>
                                                <div
                                                    class="emergency-badge position-absolute rounded-circle d-flex justify-content-center align-items-center ${searchedContacts[i].emergency ? '' : 'd-none'}">
                                                    <i class="fa-solid fa-heart-pulse" style="color: #ffffff;"></i>
                                                </div>
                                            </div>
                                            <div class="pt-1">
                                                <h3 class="contact-name fw-semibold">${searchedContacts[i].name}</h3>
                                                <div class="contact-number d-flex align-items-center gap-2 mt-1">
                                                    <div
                                                        class="number-icon d-flex align-items-center justify-content-center">
                                                        <i class="fa-solid fa-phone"></i>
                                                    </div>
                                                    <span class="number">${searchedContacts[i].phone}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="contact-details mt-3">
                                            <div class="contact-email d-flex align-items-center gap-2 mt-1">
                                                <div
                                                    class="email-icon d-flex align-items-center justify-content-center">
                                                    <i class="fa-solid fa-envelope"></i>
                                                </div>
                                                <span class="email">${searchedContacts[i].email}</span>
                                            </div>
                                            <div class="contact-address d-flex align-items-center gap-2 mt-2">
                                                <div
                                                    class="address-icon d-flex align-items-center justify-content-center">
                                                    <i class="fa-solid fa-location-dot"></i>
                                                </div>
                                                <span class="address">${searchedContacts[i].address}</span>
                                            </div>
                                            <div class="tags d-flex flex-wrap gap-2 mt-3 mb-3">
                                                <span class="group-tag">${searchedContacts[i].group}</span>
                                                <span class="emergency-tag gap-1 px-2 py-1"><i
                                                        class="fa-solid fa-heart-pulse"></i>Emergency</span>
                                            </div>
                                        </div>
                                        <div class="card-footer d-flex align-items-center justify-content-between">
                                            <div class="left-side d-flex align-items-center gap-2">
                                                <a class="call d-flex align-items-center justify-content-center">
                                                    <i class="fa-solid fa-phone"></i>
                                                </a>
                                                <button class="mail d-flex align-items-center justify-content-center">
                                                    <i class="fa-solid fa-envelope"></i>
                                                </button>
                                            </div>
                                            <div class="right-side d-flex align-items-center gap-2">
                                                <button
                                                    class="fav-btn d-flex align-items-center justify-content-center">
                                                    <i class="fa-solid fa-star"></i>
                                                </button>
                                                <button
                                                    class="emergency-btn d-flex align-items-center justify-content-center">
                                                    <i class="fa-solid fa-heart-pulse"></i>
                                                </button>
                                                <button
                                                    class="edit-btn d-flex align-items-center justify-content-center" onclick="editContact(${i})">
                                                    <i class="fa-solid fa-pen"></i>
                                                </button>
                                                <button
                                                    class="delete-btn d-flex align-items-center justify-content-center" onclick="deleteContact(${i})">
                                                    <i class="fa-solid fa-trash"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
        `
    }

    contactsRow.innerHTML = box;
}

function Totals() {
    var total = "";
    var favorites = "";
    var emergency = "";

    var favCount = contactList.filter(c => c.favorite === true).length;
    var emergCount = contactList.filter(c => c.emergency === true).length;

    total += `
        <p class="stats-title">Total</p>
        <p class="stats-value">${contactList.length}</p>
    `
    totalNbr.innerHTML = total;

    favorites += `
        <p class="stats-title">Favorites</p>
        <p class="stats-value">${favCount}</p>
    `
    favoritesNbr.innerHTML = favorites;

    emergency += `
        <p class="stats-title">Emergency</p>
        <p class="stats-value">${emergCount}</p>
    `
    emergencyNbr.innerHTML = emergency;
}

function toggleFavorite(index) {
    contactList[index].favorite = !contactList[index].favorite;

    localStorage.setItem('contactsStorage', JSON.stringify(contactList));

    displayContact();
    displayFavorites();
    Totals();
}

function toggleEmergency(index) {
    contactList[index].emergency = !contactList[index].emergency;

    localStorage.setItem('contactsStorage', JSON.stringify(contactList));

    displayContact();
    displayEmergency();
    Totals();
}

var contactRegex = {
    contactName: /^[A-Za-z ]{2,50}$/,
    contactPhone: /^(01)[0125][0-9]{8}$/,
    contactEmail: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
}

function Validation(input) {

    if (contactRegex[input.id].test(input.value)) {
        input.nextElementSibling.classList.replace('d-block', 'd-none');
        return true;
    }
    else {
        input.nextElementSibling.classList.replace('d-none', 'd-block');
        return false;
    }

}