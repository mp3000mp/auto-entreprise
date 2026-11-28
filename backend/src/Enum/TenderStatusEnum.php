<?php

declare(strict_types=1);

namespace App\Enum;

enum TenderStatusEnum: string
{
    // case DRAFT = 'draft';
    case ONGOING = 'ongoing';
    case SENT = 'sent';
    case ACCEPTED = 'accepted';
    case REFUSED = 'refused';
    case CANCELED = 'canceled';
}
