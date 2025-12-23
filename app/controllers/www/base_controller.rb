# frozen_string_literal: true

module Www
  # www サブドメイン用の基底コントローラー
  class BaseController < ApplicationController
    layout "www"
  end
end
