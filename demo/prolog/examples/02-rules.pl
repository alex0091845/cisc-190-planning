% Topic 2: rules
% Same facts as topic 1, plus rules.
% A rule says "this is true IF these other things are true".
% Read  :-  as "if", and a comma as "and".

likes(maya, tacos).
likes(maya, boba).
likes(jordan, pizza).
likes(jordan, tacos).
likes(sam, boba).

has_pet(maya, cat).
has_pet(sam, dog).

% Someone is a pet owner if they have some pet.
% The underscore means "some pet, I don't care which".
pet_owner(Person) :- has_pet(Person, _).

% Two people are food buddies if they like the same food
% and they are not the same person.
food_buddies(A, B) :- likes(A, Food), likes(B, Food), A \= B.

% Two rules with the same name work like "or":
% someone is easy to feed if they like tacos OR they like pizza.
easy_to_feed(Person) :- likes(Person, tacos).
easy_to_feed(Person) :- likes(Person, pizza).

% Questions to try:
%   pet_owner(maya).
%   pet_owner(jordan).
%   food_buddies(maya, Who).
%   food_buddies(A, B).       notice each pair shows up twice
%   easy_to_feed(Who).        notice jordan shows up twice
