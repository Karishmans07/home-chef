import { Check, ChefHat, Flame, PackageCheck, ShoppingBag, Truck } from 'lucide-react';
import { ORDER_STAGES } from '../data/orders';

const STAGE_ICONS = {
  'Order Placed': ShoppingBag,
  'Accepted by Chef': ChefHat,
  Preparing: Flame,
  'Ready for Pickup/Dispatch': PackageCheck,
  Delivered: Truck,
};

export default function OrderProgress({ currentStatus }) {
  const currentIndex = Math.max(0, ORDER_STAGES.indexOf(currentStatus));

  return (
    <nav aria-label="Order progress" className="order-progress-nav">
      <ol className="order-progress-list">
        {ORDER_STAGES.map((stage, idx) => {
          const Icon = STAGE_ICONS[stage] || Check;
          const isCompleted = idx < currentIndex || currentStatus === 'Delivered';
          const isActive = idx === currentIndex && currentStatus !== 'Delivered';
          const stateClass = isCompleted
            ? 'is-done'
            : isActive
            ? 'is-active'
            : 'is-upcoming';

          return (
            <li
              key={stage}
              className={`order-progress-step ${stateClass}`}
              aria-current={isActive ? 'step' : undefined}
            >
              <div className="order-progress-node">
                {isCompleted ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Icon size={16} aria-hidden="true" />
                )}
              </div>
              <span className="order-progress-label">{stage}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
