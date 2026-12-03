CREATE TABLE tblRole(
id SERIAL PRIMARY KEY,
role_type VARCHAR(100),
)


CREATE TABLE tblCustomer(
id SERIAL PRIMARY KEY,
username VARCHAR(100),
Password VARCHAR(100),
fullname VARCHAR(100),
birthdate DATE,
contact_no VARCHAR(100),
email VARCHAR(100),
Status VARCHAR(100),
updated_at DATE TIME,
created_at DATE TIME NOT NULL
)


CREATE TABLE tblAdmin(
id SERIAL PRIMARY KEY,
username VARCHAR(100),
Password VARCHAR(100),
payment_id INT,
bookinginformation_id INT,
guestinformation_id INT,
inquiry_id INT NOT NULL,
)


CREATE TABLE tblTourtype(
id SERIAL PRIMARY KEY,
tour_type VARCHAR(100) NOT NULL
)


CREATE TABLE tblTripplanner(
id SERIAL PRIMARY KEY,
touronly_id INT,
customize_id INT NOT NULL
)


CREATE TABLE tblTouronly(
id SERIAL PRIMARY KEY,
location VARCHAR(100),
activities VARCHAR(100),
bookinginformation_id INT,
created_at DATE TIME,
updated_at DATE TIME NOT NULL
)


CREATE TABLE tblCustomize(
id SERIAL PRIMARY KEY,
Location VARCHAR(100),
activities VARCHAR(100),
no_of_days INT,
hotel_accommodation_id INT,
tourtype_id INT,
bookinginformation_id INT,
created_at DATE TIME,
updated_at DATE TIME NOT NULL
)


CREATE TABLE tblBookinginformation(
id SERIAL PRIMARY KEY,
arrival_datetime DATE,
departure_datetime DATE,
no_of_pax INT,
created_at DATE TIME,
updated_at DATE TIME NOT NULL
)


CREATE TABLE tblHotelacccommodation(
id SERIAL PRIMARY KEY,
company_name VARCHAR(50),
bedsize VARCHAR(100),
room_type VARCHAR(100),
req_per_bed INT,
created_at DATE TIME,
updated_at DATE TIME NOT NULL
)


CREATE TABLE tblGuestinformation(
id SERIAL PRIMARY KEY,
fullname VARCHAR(100),
birthdate DATE,
email VARCHAR(100),
contact_no VARCHAR(100),
passport_no VARCHAR(100),
flight_no VARCHAR(100),
flight_photo VARCHAR(100),
valid_id VARCHAR(100),
status VARCHAR(100),
tripplanner_id INT,
Localdestination INT,
Beyond_the_philippines_id INT,
Bookinginformation_id INT NOT NULL
)


CREATE TABLE tblInquiry(
Id SERIAL PRIMARY KEY,
Fullname VARCHAR(100),
Contact_no VARCHAR(100),
Gmail VARCHAR(100),
Message VARCHAR(100),
created_at date TIME,
updated_at date TIME NOT NULL
)
CREATE TABLE tblLocaldestination(
id SERIAL PRIMARY KEY,
part_of_philippines VARCHAR(100),
region VARCHAR(100),
location VARCHAR(100),
prepacked_tour VARCHAR(100),
tourtype_id INT,
created_at date TIME,
updated_at date TIME NOT NULL
)
CREATE TABLE tblPayment(
id SERIAL PRIMARY KEY,
guestinformation_id INT,
custumer_id INT,
payment_method VARCHAR(100),
transaction_reference VARCHAR(100),
total_amount INT,
created_at Date TIME,
updated_at date TIME not null
)
CREATE TABLE tblBeyondthephilippines(
Id SERIAL PRIMARY KEY,
part VARCHAR(100),
region VARCHAR(100),
location VARCHAR(100),
prepacked_tour VARCHAR(100),
tourtype_id INT,
created_at date TIME,
updated_at date TIME NOT NULL
)