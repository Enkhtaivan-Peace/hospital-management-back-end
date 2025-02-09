import asyncHandler from "express-async-handler";
export function AsyncHandler(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  descriptor.value = asyncHandler(descriptor.value);
}
