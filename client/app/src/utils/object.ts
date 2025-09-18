type GenericObject = Record<string, PropertyKey>;

export const getObjectUniqueValuesByProperty = (
  data: GenericObject[],
  property: string,
): (PropertyKey | Record<string, PropertyKey>)[] => {
  const uniqueValues = new Set<PropertyKey | Record<string, PropertyKey>>();

  for (const item of data) {
    if (item.hasOwnProperty(property)) {
      uniqueValues.add(item[property]);
    }
  }

  const res = Array.from(uniqueValues);
  return res;
};
