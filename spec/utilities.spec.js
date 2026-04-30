const { random, removeDuplicates } = require('../src/utilities');

describe('random function', function () {

    it('should return a number',  () => {

        const result = random(2, 9);

        expect(typeof result).toBe('number');

    });

    it('should return number between 5 and 7',  () => {

        const result = random(5,7);

        expect(result).toBeGreaterThanOrEqual(5);

        expect(result).toBeLessThanOrEqual(7);

    });

    it('should return NaN if one argument passed',  () => {

        const result = random(3);

        expect(Number.isNaN(result)).toBeTrue();

    });

});


//============================================

describe('removeDuplicates function', function () {

   it('should return an array',  () => {

      const result = removeDuplicates([1,2,2,3]);

      expect(Array.isArray(result)).toBeTrue();

   });


   it('should return correct array length',  () => {

      const result = removeDuplicates([1,2,2,3]);

      expect(result.length).toBe(3);

   });


   it('should contain only unique elements',  () => {

      const result = removeDuplicates([1,2,2,3]);

      expect(result).toEqual([1,2,3]);

   });
   
});
