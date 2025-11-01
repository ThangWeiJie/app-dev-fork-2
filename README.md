
# Server Side NestJS

## Module 1: Auth module

- Handles authentication logic
- Service methods:
	- ``login(loginUserDTO)``: Returns a signed payload of the user object if passwords match, throws a HTTP 401 error otherwise
- Controller endpoints:
	- ``login(loginUserDTO: LoginUserDTO)``: 
		- `POST` method
		- Returns the signed payload of the user object
## Module 2: User module

- Purpose: Handles User CRUD logic
- Methods:
	- ``findUser(findUserDTO)``: Returns a user object with the specified email, throws a NotFoundException is no such user was found
- Exports the service for use by the Auth module


# Massive TODOs

- Change jwtservice token
- Add password hashing
- Add database security
