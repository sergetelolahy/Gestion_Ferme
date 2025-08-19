function CartCadre({ product }) {
  return (
    <>
      {product && (
        <div className="flex items-center bg-gray-100 p-3 lg:p-6">
          <div className="flex flex-3/5 items-center">
            <div className="flex-1/2">
              <p className="text-sm font-medium lg:text-lg">{product.title}</p>
              <button className="text-xs text-gray-400 hover:text-indigo-600">
                Remove
              </button>
            </div>
          </div>
          <div className="flex-1/20 text-center">
            <p>{product.quantity}</p>
          </div>
          <div className="flex-3/20 text-end">
            <p className="text-sm font-medium">£{product.price * product.quantity}</p>
            <p className="text-sm text-gray-400">£{product.price} each</p>
          </div>
        </div>
      )}
    </>
  );
}

export default CartCadre;
