import { useState } from "react";

export default function App() {
  const [cars, setCars] = useState([
    { id: 1, make: "Toyota", model: "Camry", year: 2020 },
    { id: 2, make: "Honda", model: "Civic", year: 2019 },
    { id: 3, make: "Ford", model: "Mustang", year: 2021 },
    { id: 4, make: "Chevrolet", model: "Malibu", year: 2018 },
    { id: 5, make: "Nissan", model: "Altima", year: 2022 },
    { id: 6, make: "BMW", model: "3 Series", year: 2020 },
  ]);
  const [loading, setLoading] = useState(false);

  const handleAddCar = (e) => {
    e.preventDefault();
    setLoading(true);
    const form = e.target;
    if (!form.make.value || !form.model.value || !form.year.value) {
      alert("Please fill in all fields");
      setLoading(false);
      return;
    }
    const newCar = {
      id: cars.length + 1,
      make: form.make.value,
      model: form.model.value,
      year: parseInt(form.year.value),
    };
    setTimeout(() => {
      setCars([...cars, newCar]);
      setLoading(false);
      form.reset();
    }, 1000);
  };

  return (
    <div className="p-12">
      <h1 className="text-3xl font-bold underline text-center mb-6">
        Car Store
      </h1>

      <div className="grid grid-cols-3 gap-2 ">
        <ul className="grid col-span-2 bg-amber-100 p-4">
          {cars.map((car) => (
            <li
              className="border p-2 my-1 rounded-lg cursor-pointer hover:bg-amber-300"
              key={car.id}
            >
              {car.make} {car.model} - {car.year}
            </li>
          ))}
        </ul>
        <div className="bg-amber-200 p-4">
          <h1>Add New Car</h1>
          <form onSubmit={handleAddCar} className="flex flex-col">
            <input
              name="make"
              className="border p-2 my-2 outline-none text-gray-600 rounded-lg "
              type="text"
              placeholder="Make"
            />
            <input
              className="border p-2 my-2 outline-none text-gray-600 rounded-lg"
              type="text"
              name="model"
              placeholder="Model"
            />
            <input
              className="border p-2 my-2 outline-none text-gray-600 rounded-lg"
              type="number"
              name="year"
              placeholder="Year"
            />
            <button
              className="bg-amber-400 p-2 cursor-pointer rounded-lg hover:bg-amber-500"
              type="submit"
            >
              {loading ? "Adding..." : "Add Car"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
