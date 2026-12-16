# The production lane must never issue a receipt based on a build merely
# appearing in App Store Connect. Keep polling policy independent of I/O so
# failures and timing can be tested without an Apple account.
module ProductionCandidate
  def self.await_valid(version:, number:, deadline:, clock:, pause:, lookup:, eligible_lookup:)
    loop do
      build = lookup.call
      if build
        case build.processing_state
        when 'FAILED', 'INVALID'
          raise "Apple marked #{version} (#{number}) #{build.processing_state}."
        when 'VALID'
          eligible = eligible_lookup.call
          if eligible && eligible.id == build.id &&
             eligible.version.to_s == number.to_s &&
             eligible.processing_state == 'VALID'
            return eligible
          end
          raise "Apple did not confirm #{version} (#{number}) as App Store eligible; check the existing upload before retrying."
        end
      end
      if clock.call >= deadline
        raise "Timed out checking #{version} (#{number}) in App Store Connect. Check the existing upload before retrying."
      end
      pause.call
    end
  end

  def self.verify_archive!(metadata, bundle_id:, version:, number:)
    expected = {
      'CFBundleIdentifier' => bundle_id,
      'CFBundleShortVersionString' => version,
      'CFBundleVersion' => number.to_s
    }
    unless expected.all? { |field, value| metadata[field] == value }
      raise 'The signed archive does not match the TENS bundle, reserved App Store version and assigned build number; nothing was uploaded.'
    end
  end
end
