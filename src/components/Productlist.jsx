import React from "react";

export default function ProductList({ products }) {
  if (!products || products.length === 0) {
    return (
      <div className="text-center text-gray-600">
        There are no products available
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Price</th>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.price}</td>
              <td>{product.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
