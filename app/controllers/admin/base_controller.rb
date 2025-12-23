# frozen_string_literal: true

module Admin
  # admin サブドメイン用の基底コントローラー
  class BaseController < ApplicationController
    layout "admin"
  end
end
