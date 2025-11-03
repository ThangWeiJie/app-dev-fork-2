
# Server Side NestJS

## Module 1: Auth module

- Handles authentication logic
- Service methods:
	- ``login(loginUserDTO)``: Returns a signed payload of the user object if passwords match, throws a HTTP 401 error otherwise
- Controller endpoints:
	- ``login(loginUserDTO: LoginUserDTO)``: 
		- `POST` method
		- Returns the signed payload of the user object, along with certain properties of the user object (dont know what I'm going to use them for)
## Module 2: User module

- Purpose: Handles User CRUD logic
- Methods:
	- ``findUser(findUserDTO)``: Returns a user object with the specified email, throws a NotFoundException is no such user was found
- Exports the service for use by the Auth module


# TODOs

- Change jwtservice token
- Header username based on logged in user
	- How do I access the user object between pages
	- How do I store the JWT token safely, HTTP only cookies
- Sidebar styling (Corresponding page buttons are highlighted)
