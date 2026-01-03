# Diamond Art

This is a little art project I made to satisfy a curiosity and to make my kind of "art" with my kids.

## Background

When I was in high school, I was fascinated by the shapes I could make only with straight lines.

![Basic Diamond Shape](./samples/BasicDiamond.svg)

I carried this one particular design around with me for the next 30 years.  One day, I looked at it and thought, "I should be able to re-create this digitally and at a much more satisfying resolution.  Hence, this project.

![The Design That Created This Project](./samples/InAndOut.svg)

## How to Use This Repo

Make a cool design in the `./defs` folder and run `npm run build`.

### Structure of a definition

There's a `DiamondDefinition` type for the structure of a definition file.  Build your design however you wish and then export the definition as the default export.
