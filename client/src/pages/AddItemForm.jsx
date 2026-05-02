import { useFormik } from "formik";
import { itemValidationSchema } from "../schemas/ItemValidationSchema";
import { toFormikValidationSchema } from "zod-formik-adapter";
export default function AddItemForm(props) {
  const { categories } = props;
  const formik = useFormik({
    initialValues: {
      name: "",
      price: 0,
      categoryId: "",
    },
    validationSchema: toFormikValidationSchema(itemValidationSchema),
    onSubmit: (values) => {
      console.log(values);
    },
  });
  return (
    <div className="flex justify-center items-center h-[500px]">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="text-2xl font-bold text-center py-2">
          <h1>Add New Item</h1>
        </div>
        <form onSubmit={formik.handleSubmit} className="card-body">
          <fieldset className="fieldset">
            <label htmlFor="name" className="label">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="input"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Name"
            />
            {formik.touched.name && formik.errors.name && (
              <div className="text-error">{formik.errors.name}</div>
            )}
            <label className="label">Price</label>
            <input
              id="price"
              name="price"
              type="number"
              className="input"
              value={formik.values.price}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Price"
            />
            {formik.touched.price && formik.errors.price && (
              <div className="text-error">{formik.errors.price}</div>
            )}
            <label className="label">Category</label>
            <select
              id="categoryId"
              name="categoryId"
              className="select"
              value={formik.values.categoryId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={Number(cat.id)}>
                  {cat.name}
                </option>
              ))}
            </select>
            {formik.touched.categoryId && formik.errors.categoryId && (
              <div className="text-error">{formik.errors.categoryId}</div>
            )}
            <button type="submit" className="btn btn-success text-white mt-4">
              Add
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
