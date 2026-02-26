import { toast } from 'sonner';

export const useToast = () => {
  const showAddedToCart = (productName: string) => {
    toast.success(`${productName} добавлен в корзину`, {
      description: 'Перейдите в корзину для оформления заказа',
      action: {
        label: 'В корзину',
        onClick: () => {
          // Cart will be opened by the store
        },
      },
    });
  };

  const showAddedToWishlist = (productName: string) => {
    toast.success(`${productName} добавлен в избранное`);
  };

  const showRemovedFromWishlist = (productName: string) => {
    toast.info(`${productName} удален из избранного`);
  };

  const showAddedToCompare = (productName: string) => {
    toast.success(`${productName} добавлен к сравнению`);
  };

  const showRemovedFromCompare = (productName: string) => {
    toast.info(`${productName} удален из сравнения`);
  };

  const showCompareLimit = () => {
    toast.error('Можно сравнивать не более 3 товаров');
  };

  return {
    showAddedToCart,
    showAddedToWishlist,
    showRemovedFromWishlist,
    showAddedToCompare,
    showRemovedFromCompare,
    showCompareLimit,
  };
};
