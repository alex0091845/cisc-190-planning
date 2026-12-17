% Topic 1: facts
% A fact is something we tell Prolog is true.
% Names start with a lowercase letter. Every fact ends with a period.

likes(maya, tacos).
likes(maya, boba).
likes(jordan, pizza).
likes(jordan, tacos).
likes(sam, boba).

has_pet(maya, cat).
has_pet(sam, dog).

% Questions to try (type them after ?- ):
%   likes(maya, tacos).     yes or no?
%   likes(sam, pizza).      yes or no?
%   likes(maya, Food).      a capital letter means "fill this in for me"
%   likes(Who, tacos).
%   has_pet(Person, Pet).
